// Original artwork: a feather close-up drawn barb by barb.
// Usage: feathers closeup W H out.ppm
#include <dispatch/dispatch.h>
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { float x, y, z; } V;
static V v(float x, float y, float z) { return (V){x, y, z}; }
static V add(V a, V b) { return v(a.x + b.x, a.y + b.y, a.z + b.z); }
static V mul(V a, float k) { return v(a.x * k, a.y * k, a.z * k); }
static float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static V norm(V a) { return mul(a, 1 / sqrtf(dot(a, a) + 1e-12f)); }
static float clampf(float x, float a, float b) { return x < a ? a : x > b ? b : x; }
static float mixf(float a, float b, float t) { return a + (b - a) * t; }
static float sstep(float a, float b, float x) { x = clampf((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
static float hash(int a, int b) {
  unsigned h = (unsigned)a * 374761393u + (unsigned)b * 668265263u;
  h = (h ^ (h >> 13)) * 1274126177u;
  return ((h ^ (h >> 16)) & 0xffffff) / 16777215.f;
}
static float noise1(float x, int s) {
  int i = (int)floorf(x); float f = x - i; f = f * f * (3 - 2 * f);
  return mixf(hash(i, s), hash(i + 1, s), f);
}
static float noise2(float x, float y, int s) {
  int i = (int)floorf(x), j = (int)floorf(y); float fx = x - i, fy = y - j;
  fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
  return mixf(mixf(hash(i + j * 57, s), hash(i + 1 + j * 57, s), fx),
              mixf(hash(i + (j + 1) * 57, s), hash(i + 1 + (j + 1) * 57, s), fx), fy);
}

static int W, H;
static float *img; // rgb, linear-ish light added over the page colour
static V KEY, RIM, EYE = {0, 0, 1};
static float keyGain = 1, rimGain = 1;

static void put(int x, int y, V c, float a) {
  float *p = img + (y * W + x) * 3;
  p[0] = mixf(p[0], c.x, a); p[1] = mixf(p[1], c.y, a); p[2] = mixf(p[2], c.z, a);
}
// Steel ramp: deep blue in the shadows, cool white in the highlights.
static V steel(float i) {
  float t = clampf(i, 0, 1);
  return mul(v(mixf(.42f, .93f, t), mixf(.60f, .965f, t), mixf(.92f, 1.f, t)), i);
}

// Light falls off across the frame, as from one lamp near the subject.
static float poolX, poolY, poolR = 0, poolMin;
static float pool(float x, float y) {
  if (poolR == 0) return 1;
  float d = hypotf(x - poolX, (y - poolY) * H / W) / poolR; return poolMin + (1 - poolMin) * expf(-d * d);
}

typedef struct {
  float x, y, dir, len, wid, bend; // bend: total turn in radians over the length
  V n;        // surface normal of the body under the feather
  float gain; // overall brightness
  float barb; // barb spacing in pixels
  int seed; float order;
  float shadow, blur;
} F;

static void feather(const F *f) {
  float L = f->len, k = f->bend / L, R = fabsf(k) > 1e-7f ? 1 / k : 1e7f;
  float c = cosf(f->dir), s = sinf(f->dir), ext = L * 1.05f + f->wid * 2;
  int x0 = clampf(f->x - ext, 0, W), x1 = clampf(f->x + ext, 0, W);
  int y0 = clampf(f->y - ext, 0, H), y1 = clampf(f->y + ext, 0, H);
  if (y1 <= y0 || x1 <= x0) return;
  V HK = norm(add(KEY, EYE)), HR = norm(add(RIM, EYE));
  dispatch_apply(y1 - y0, dispatch_get_global_queue(QOS_CLASS_USER_INITIATED, 0), ^(size_t yy) {
    int y = y0 + (int)yy;
    for (int x = x0; x < x1; x++) {
      float dx = x - f->x, dy = y - f->y;
      float lx = dx * c + dy * s, ly = -dx * s + dy * c, t, off, turn;
      if (R > 0) { turn = atan2f(lx, R - ly); t = R * turn; off = R - hypotf(lx, R - ly); }
      else { turn = -atan2f(lx, ly - R); t = R * turn; off = hypotf(lx, ly - R) + R; }
      float u = t / L;
      if (u < -.02f || u > 1.08f) continue;
      float uc = clampf(u, 0, 1), side = off < 0 ? -1 : 1, ad = fabsf(off);
      float prof = (.12f + .88f * sstep(0, .3f, uc)) * powf(fmaxf(0, 1 - powf(uc, 2.6f)), .8f);
      float w = f->wid * prof * (side > 0 ? 1.f : .78f);
      if (ad > w * 1.6f + 14) continue;
      float slant = 1.35f + .5f * uc;
      float bf = (t - ad * slant * (.72f + .4f * ad / fmaxf(w, 1))) / f->barb + 1000; int id = (int)floorf(bf); float fr = bf - id;
      // barbs cling together in bundles; some bundles end early or part
      int g = id / 7; float cut = 1 - .05f * noise1(bf / 16, f->seed) - .018f * hash(g, f->seed) - .012f * hash(id, f->seed + 3);
      if (hash(id / 23, f->seed + 9) > .88f) cut -= .22f * powf(fmaxf(0, 1 - fabsf((bf - floorf(bf / 23) * 23) / 11.5f - 1) * 3), .7f);
      float whole = w; w *= cut;
      float sn = ad / fmaxf(w, .5f);
      float px = 1.2f + f->blur;
      float a = sstep(px, -px, ad - w) * sstep(-.01f, .02f, u);
      // contact shadow on whatever lies underneath
      float sh = f->shadow * sstep(1.55f, .9f, ad / (whole + 6)) * sstep(1.07f, .93f, u) * sstep(-.02f, .1f, u);
      float *p = img + (y * W + x) * 3; for (int q = 0; q < 3; q++) p[q] *= 1 - sh * .8f;
      if (a <= 0) continue;

      float A = atanf(1 / slant), ang = f->dir + turn + side * A;
      float lift = .75f - 1.5f * sn + .25f * (noise1(uc * 5, f->seed) - .5f);
      V T = norm(v(cosf(ang), sinf(ang), lift));
      T = norm(add(T, mul(f->n, -dot(T, f->n) * .75f)));
      float dif = fmaxf(0, dot(f->n, KEY)), form = .14f + .86f * dif;
      float hk = dot(T, HK), hr = dot(T, HR);
      float sk = powf(fmaxf(0, 1 - hk * hk), 11), sk2 = powf(fmaxf(0, 1 - hk * hk), 60);
      float sr = powf(fmaxf(0, 1 - hr * hr), 9) * (.25f + .75f * fmaxf(0, dot(f->n, RIM)));
      float ridge = .62f + .38f * cosf(6.2832f * fr);
      if (f->barb > 5) ridge = .35f + .65f * powf(sinf(3.1416f * fr), .7f);
      float vary = .78f + .44f * hash(id, f->seed + 1), bundle = .85f + .3f * hash(g, f->seed + 2);
      float base = .25f + .75f * sstep(.0f, .45f, uc);
      float I = f->gain * base * ridge * vary * bundle * pool((float)x / W, (float)y / H);
      V col = steel(keyGain * I * form * (.05f + .5f * sk + .38f * sk2));
      col = add(col, mul(v(.14f, .40f, .82f), rimGain * I * sr * .55f));
      // lit outer edge
      float edge = sstep(w * .12f + 3, 0, w - ad) * (side * sinf(f->dir + turn + 1.5708f) * KEY.y + side * cosf(f->dir + turn + 1.5708f) * KEY.x > 0 ? 1.f : .25f);
      col = add(col, steel(f->gain * form * edge * .28f * keyGain));
      // shaft
      float rw = fmaxf(1.1f, f->wid * .05f * (1.05f - uc));
      float ra = sstep(rw + 1, rw - 1, ad) * sstep(1, .9f, uc);
      float rn = clampf(off / rw, -1, 1);
      V N = norm(v(-sinf(f->dir + turn) * rn, cosf(f->dir + turn) * rn, sqrtf(1.05f - rn * rn)));
      V rc = steel(f->gain * keyGain * (.25f + .75f * form) * (.10f + .75f * powf(fmaxf(0, dot(N, HK)), 14)));
      col = v(mixf(col.x, rc.x, ra), mixf(col.y, rc.y, ra), mixf(col.z, rc.z, ra));
      put(x, y, col, a);
    }
  });
}

static int byOrder(const void *a, const void *b) { float d = ((F *)b)->order - ((F *)a)->order; return d > 0 ? 1 : d < 0 ? -1 : 0; }
static void drawAll(F *fs, int n) { qsort(fs, n, sizeof(F), byOrder); for (int i = 0; i < n; i++) feather(fs + i); }

static V bez(V a, V b, V c, V d, float t) {
  float m = 1 - t; return add(add(mul(a, m * m * m), mul(b, 3 * m * m * t)), add(mul(c, 3 * m * t * t), mul(d, t * t * t)));
}

static void closeup(void) {
  KEY = norm(v(-.35f, -.75f, .55f)); RIM = norm(v(.8f, .3f, .4f)); keyGain = 1.55f; rimGain = .8f;
  poolX = .58f; poolY = .30f; poolR = .38f; poolMin = .07f;
  float S = W / 1600.f;
  F fs[] = {
    {-200, 260, -.42f, 1700, 330, .22f, {0}, .34f, 6, 11, 9, .7f, 9},
    {260, 1240, -.60f, 1750, 300, .30f, {0}, .42f, 6, 12, 8, .8f, 5},
    {-260, 700, -.36f, 1900, 300, -.12f, {0}, .62f, 6.5f, 13, 7, .9f, 2},
    {-160, 1060, -.50f, 1980, 330, .26f, {0}, 1.15f, 7, 14, 6, 1, 0},
    {620, 1330, -.66f, 1500, 250, .34f, {0}, .7f, 6.5f, 15, 5, .9f, 1.5f},
  };
  int n = sizeof fs / sizeof *fs;
  for (int i = 0; i < n; i++) {
    fs[i].x *= S; fs[i].y *= S; fs[i].len *= S; fs[i].wid *= S; fs[i].barb *= S; fs[i].blur *= S;
    fs[i].n = norm(v(-.15f, -.35f, .9f));
  }
  drawAll(fs, n);
}

int main(int c, char **a) {
  W = atoi(a[2]); H = atoi(a[3]); img = calloc(W * (size_t)H * 3, sizeof(float));
  closeup();
  FILE *o = fopen(a[4], "wb"); fprintf(o, "P6 %d %d 255\n", W, H);
  const float bg[3] = {5, 10, 18};
  for (int i = 0; i < W * H; i++) for (int q = 0; q < 3; q++) {
    float g = (hash(i, 5) - .5f) * 2.2f, e = powf(1 - expf(-1.6f * img[i * 3 + q]), 1.18f);
    fputc((int)clampf(bg[q] + (250 - bg[q]) * e + g * (e > .004f), 0, 255), o);
  }
  fclose(o); return 0;
}
