// Original artwork: a mountain range, nested rings and stacked plates.
// Usage: scenes mountains|rings|plates W H out.ppm
#include <dispatch/dispatch.h>
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { float x, y, z; } V;
static V v(float x, float y, float z) { return (V){x, y, z}; }
static V add(V a, V b) { return v(a.x + b.x, a.y + b.y, a.z + b.z); }
static V sub(V a, V b) { return v(a.x - b.x, a.y - b.y, a.z - b.z); }
static V mul(V a, float k) { return v(a.x * k, a.y * k, a.z * k); }
static float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static V cross(V a, V b) { return v(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x); }
static V norm(V a) { return mul(a, 1 / sqrtf(dot(a, a) + 1e-12f)); }
static float cl(float x, float a, float b) { return x < a ? a : x > b ? b : x; }
static float mx(float a, float b, float t) { return a + (b - a) * t; }
static V mix3(V a, V b, float t) { return add(mul(a, 1 - t), mul(b, t)); }
static float ss(float a, float b, float x) { x = cl((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
static float hash(int a, int b) {
  unsigned h = (unsigned)a * 374761393u + (unsigned)b * 668265263u; h = (h ^ (h >> 13)) * 1274126177u;
  return ((h ^ (h >> 16)) & 0xffffff) / 16777215.f;
}
static float noise(float x, float y) {
  int i = floorf(x), j = floorf(y); float fx = x - i, fy = y - j;
  fx = fx * fx * fx * (fx * (fx * 6 - 15) + 10); fy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  return mx(mx(hash(i, j), hash(i + 1, j), fx), mx(hash(i, j + 1), hash(i + 1, j + 1), fx), fy);
}

/* ---------- mountains ---------- */
enum { G = 2048 };
static float *hm;
static float hAt(float x, float y) { // grid units, bilinear
  x = cl(x, 0, G - 1.01f); y = cl(y, 0, G - 1.01f); int i = x, j = y; float fx = x - i, fy = y - j; float *p = hm + j * G + i;
  return mx(mx(p[0], p[1], fx), mx(p[G], p[G + 1], fx), fy);
}
static void terrain(void) {
  hm = malloc(sizeof(float) * G * G);
  dispatch_apply(G, dispatch_get_global_queue(0, 0), ^(size_t j) {
    for (int i = 0; i < G; i++) {
      float x = i / (float)G * 7, y = j / (float)G * 7, wx = noise(x * .9f + 9, y * .9f) - .5f, wy = noise(x * .9f, y * .9f + 31) - .5f;
      float a = .5f, f = 1, s = 0, w = 1;
      for (int o = 0; o < 9; o++) {
        float n = 1 - fabsf(2 * noise((x + wx * .9f) * f + o * 17.3f, (y + wy * .9f) * f + o * 7.7f) - 1);
        n = n * n * w; s += n * a; w = cl(n * 1.9f, 0, 1); a *= .5f; f *= 2.03f;
      }
      // one dominant peak slightly left of centre, foothills around it
      float px = (i - .43f * G) / (G * .17f), py = (j - .44f * G) / (G * .12f);
      float peak = 1 / (1 + px * px + py * py), px2 = (i - .74f * G) / (G * .12f), py2 = (j - .5f * G) / (G * .1f), pk2 = 1 / (1 + px2 * px2 + py2 * py2);
      hm[j * G + i] = (s * (.42f + .75f * peak + .32f * pk2) + peak * .34f + pk2 * .12f) * 300 * ss(.03f, .30f, j / (float)G);
    }
  });
  float *raw = malloc(sizeof(float) * G * G), *tmp = malloc(sizeof(float) * G * G); memcpy(raw, hm, sizeof(float) * G * G);
  // rain: droplets carve gullies and leave sediment
  for (int d = 0; d < 420000; d++) {
    float x = hash(d, 1) * (G - 4) + 2, y = hash(d, 2) * (G - 4) + 2, dx = 0, dy = 0, sp = 1, wa = 1, se = 0;
    for (int k = 0; k < 48; k++) {
      int i = x, j = y; float u = x - i, w = y - j; float *p = hm + j * G + i;
      float gx = (p[1] - p[0]) * (1 - w) + (p[G + 1] - p[G]) * w, gy = (p[G] - p[0]) * (1 - u) + (p[G + 1] - p[1]) * u, h = hAt(x, y);
      dx = dx * .06f - gx * .94f; dy = dy * .06f - gy * .94f; float l = hypotf(dx, dy); if (l < 1e-5f) break; dx /= l; dy /= l;
      float nx = x + dx, ny = y + dy; if (nx < 2 || ny < 2 || nx > G - 3 || ny > G - 3) break;
      float dh = hAt(nx, ny) - h, cap = fmaxf(-dh, .01f) * sp * wa * 5, q;
      if (se > cap || dh > 0) q = -(dh > 0 ? fminf(dh, se) : (se - cap) * .3f); else q = fminf((cap - se) * .3f, -dh);
      p[0] -= q * (1 - u) * (1 - w); p[1] -= q * u * (1 - w); p[G] -= q * (1 - u) * w; p[G + 1] -= q * u * w; se += q;
      sp = sqrtf(fmaxf(0, sp * sp - dh * 1.5f)); wa *= .985f; x = nx; y = ny;
    }
  }
  // spread each droplet's cut over its neighbours so gullies read as rock, not scratches
  for (int i = 0; i < G * G; i++) hm[i] -= raw[i];
  for (int pass = 0; pass < 3; pass++) {
    for (int j = 1; j < G - 1; j++) for (int i = 1; i < G - 1; i++) { float *q = hm + j * G + i; tmp[j * G + i] = (4 * q[0] + 2 * (q[1] + q[-1] + q[G] + q[-G]) + q[G + 1] + q[G - 1] + q[1 - G] + q[-1 - G]) / 16; }
    for (int j = 1; j < G - 1; j++) memcpy(hm + j * G + 1, tmp + j * G + 1, sizeof(float) * (G - 2));
  }
  for (int i = 0; i < G * G; i++) hm[i] = raw[i] + .8f * hm[i];
}
static V sky(V d) {
  float e = cl(d.y, 0, 1); V c = mix3(v(.30f, .47f, .66f), v(.035f, .075f, .13f), ss(0, .16f, e)); c = mix3(c, v(.0f, .0f, .0f), ss(.10f, .36f, e));
  return mul(c, .62f * (.55f + .6f * expf(-powf((d.x - .12f) / .55f, 2))));
}
static V mountains(float sx, float sy) { // sx in [-aspect, aspect], sy up
  V o = v(.47f * G, 150, -.10f * G), f = norm(v(0, .035f, 1)), r = v(1, 0, 0), u = cross(f, r), d = norm(add(add(mul(f, 1.75f), mul(r, sx)), mul(u, sy)));
  float t = .12f * G, pt = t; int hit = 0;
  for (int i = 0; i < 1400 && t < 1.15f * G; i++) {
    V p = add(o, mul(d, t)); if (p.x < 0 || p.x > G || p.z > G) break; if (p.y > 420 && d.y > 0) break;
    float h = p.z < 0 ? 0 : hAt(p.x, p.z), g = p.y - h; if (g < 0) { hit = 1; break; } pt = t; t += cl(g * .35f, .35f, 6);
  }
  if (!hit) return sky(d);
  for (int i = 0; i < 9; i++) { float m = (pt + t) / 2; V p = add(o, mul(d, m)); if (p.y < hAt(p.x, p.z)) t = m; else pt = m; }
  V p = add(o, mul(d, t)); float e = 1.1f + t * .0007f;
  V n = norm(v(hAt(p.x - e, p.z) - hAt(p.x + e, p.z), 2 * e, hAt(p.x, p.z - e) - hAt(p.x, p.z + e)));
  V L = norm(v(-.80f, .42f, -.16f)); float sh = 1, a = 0;
  for (float s = 3; s < 420; s += 2 + s * .025f) { V q = add(p, mul(L, s)); float g = q.y - hAt(q.x, q.z); sh = fminf(sh, .5f + 9 * g / s); if (sh <= 0) break; }
  sh = cl(sh, 0, 1);
  for (int i = 0; i < 12; i++) { float g = i * .5236f; for (int k = 1; k < 4; k++) { float q = k * k * 5; a += cl((hAt(p.x + cosf(g) * q, p.z + sinf(g) * q) - p.y) / q, 0, 1.4f); } }
  float ao = expf(-a / 36 * 2.4f), snow = ss(.42f, .68f, n.y + .18f * (noise(p.x * .11f, p.z * .11f) - .5f)) * ss(70, 190, p.y + 50 * noise(p.x * .02f, p.z * .02f));
  float alb = mx(.20f, .95f, snow), dif = cl(dot(n, L), 0, 1) * sh;
  V c = add(mul(v(.93f, .97f, 1), alb * dif * 2.3f), mul(v(.10f, .20f, .33f), alb * ao * (.35f + .3f * n.y)));
  c = add(c, mul(v(.012f, .024f, .042f), ao));
  c = mul(c, ss(20, 170, p.y) * .85f + .15f); // the valley falls into darkness
  float fog = 1 - expf(-powf(fmaxf(0, t - .3f * G) / (.95f * G), 1.6f)); return mix3(c, v(.12f, .20f, .30f), fog * .75f);
}

/* ---------- signed-distance scenes ---------- */
static int scene;
static V rx(V p, float a) { float c = cosf(a), s = sinf(a); return v(p.x, c * p.y - s * p.z, s * p.y + c * p.z); }
static V ry(V p, float a) { float c = cosf(a), s = sinf(a); return v(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }
static V rz(V p, float a) { float c = cosf(a), s = sinf(a); return v(c * p.x - s * p.y, s * p.x + c * p.y, p.z); }
static float box3(V p, V b, float r) {
  V q = v(fabsf(p.x) - b.x + r, fabsf(p.y) - b.y + r, fabsf(p.z) - b.z + r); V m = v(fmaxf(q.x, 0), fmaxf(q.y, 0), fmaxf(q.z, 0));
  return sqrtf(dot(m, m)) + fminf(fmaxf(q.x, fmaxf(q.y, q.z)), 0) - r;
}
static float map(V p, int *id) {
  float best = 1e9f;
  if (scene == 1) { // nested access rings, each turned a little further and each with one opening
    for (int i = 0; i < 9; i++) {
      V q = rx(rz(p, .35f), 1.12f + .115f * i); q = ry(q, .5f + i * .72f); float R = .30f + i * .175f, l = hypotf(q.x, q.z);
      float dx = fabsf(l - R) - .026f, dy = fabsf(q.y) - .105f, d = hypotf(fmaxf(dx, 0), fmaxf(dy, 0)) + fminf(fmaxf(dx, dy), 0) - .010f;
      float gap = .075f - hypotf(q.z, q.y * .0f); if (q.x > 0) d = fmaxf(d, gap);
      if (d < best) { best = d; *id = i; }
    }
  } else { // plates stacked in register, drifting as they rise
    for (int i = 0; i < 11; i++) {
      float k = i - 5; V q = v(p.x - .07f * k + .05f * sinf(i * 1.7f), p.y - k * .172f, p.z + .03f * k); q = ry(q, .62f + .045f * k);
      float d = box3(q, v(.98f, .046f, .98f), .022f); if (d < best) { best = d; *id = i; }
    }
  }
  return best;
}
static V nrm(V p) { int i; float e = .0006f; return norm(v(map(v(p.x + e, p.y, p.z), &i) - map(v(p.x - e, p.y, p.z), &i), map(v(p.x, p.y + e, p.z), &i) - map(v(p.x, p.y - e, p.z), &i), map(v(p.x, p.y, p.z + e), &i) - map(v(p.x, p.y, p.z - e), &i))); }
static float strip(V d, V c, float w, float h) { // softbox seen in a reflection
  V z = norm(c), x = norm(cross(v(0, 1, .01f), z)), y = cross(z, x); float k = dot(d, z); if (k <= 0) return 0;
  return ss(w * 1.5f, w * .5f, fabsf(dot(d, x) / k)) * ss(h * 1.5f, h * .5f, fabsf(dot(d, y) / k));
}
static V env(V d) {
  V c = mul(v(.05f, .09f, .15f), .5f + .5f * d.y);
  c = add(c, mul(v(.95f, .98f, 1), 1.9f * strip(d, v(-.7f, .75f, -.45f), .22f, .9f)));
  c = add(c, mul(v(.75f, .86f, 1), .55f * strip(d, v(.25f, 1, .35f), .5f, .3f)));
  c = add(c, mul(v(.14f, .48f, 1), 1.0f * strip(d, v(1, -.05f, -.1f), .22f, .8f)));
  c = add(c, mul(v(.55f, .72f, .95f), .42f * strip(d, v(-.55f, .42f, 1), .75f, .22f)));  // sheen on upward faces
  c = add(c, mul(v(.90f, .95f, 1), 1.1f * strip(d, v(-1, -.30f, -.75f), .30f, .7f)));   // front-left edges
  return c;
}
static int march(V o, V d, float *t, int *id) { for (int i = 0; i < 220; i++) { float h = map(add(o, mul(d, *t)), id); if (h < .0005f) return 1; *t += h * .85f; if (*t > 12) break; } return 0; }
static V shade(V o, V d, int depth) {
  float t = 0; int id = 0; if (!march(o, d, &t, &id)) return v(0, 0, 0);
  V p = add(o, mul(d, t)), n = nrm(p), c = v(0, 0, 0); float ao = 0; int k;
  for (int i = 1; i < 6; i++) { float h = i * .045f; ao += (h - map(add(p, mul(n, h)), &k)) / (1 << i); } ao = cl(1 - 5 * ao, .04f, 1);
  enum { R = 14 }; // rough reflection
  for (int i = 0; i < R; i++) {
    float a = hash((int)(p.x * 9e4f) + i * 71, (int)(p.y * 9e4f)) - .5f, b = hash((int)(p.z * 9e4f) + i * 37, (int)(p.x * 7e4f)) - .5f, g = hash((int)(p.y * 8e4f) + i * 13, (int)(p.z * 7e4f)) - .5f;
    V m = norm(add(n, mul(v(a, b, g), .20f))), r = sub(d, mul(m, 2 * dot(d, m))); float tt = .02f; int q; V e;
    if (march(add(p, mul(n, .004f)), r, &tt, &q)) e = depth ? v(.01f, .02f, .035f) : mul(v(.02f, .04f, .07f), 1); else e = env(r);
    c = add(c, e);
  }
  c = mul(c, 1.f / R);
  if (scene == 1) { // brushed around the ring: highlights fan out from the centre
    V ax = rz(rx(v(0, 1, 0), -(1.12f + .115f * id)), -.35f), T = norm(cross(ax, p)), H1 = norm(sub(norm(v(-.62f, .72f, -.55f)), d)), H2 = norm(sub(norm(v(.95f, -.35f, -.25f)), d));
    float a1 = dot(T, H1), a2 = dot(T, H2), g = .8f + .35f * hash((int)(sqrtf(dot(p, p)) * 900), id);
    float up = .30f + .70f * cl(dot(n, norm(v(-.45f, .6f, -.65f))), 0, 1);
    c = add(c, mul(v(.90f, .95f, 1), g * up * (1.5f * powf(1 - a1 * a1, 34) + .16f * powf(1 - a1 * a1, 5))));
    c = add(c, mul(v(.12f, .44f, .95f), g * .75f * powf(1 - a2 * a2, 30)));
  }
  if (scene == 2) { // brushed along each edge
    float g = .72f + .5f * hash((int)(p.y * 900), id), e1 = cl(dot(n, norm(v(-.80f, .05f, -.60f))), 0, 1), e2 = cl(dot(n, norm(v(.75f, 0, -.66f))), 0, 1), run = ss(-1.5f, .5f, p.x);
    c = add(c, add(mul(v(.90f, .95f, 1), g * .85f * powf(e1, 6) * (.18f + .82f * run)), mul(v(.12f, .42f, .9f), g * .35f * powf(e2, 8))));
    c = add(c, mul(v(.62f, .76f, .95f), .30f * powf(cl(n.y, 0, 1), 20) * ss(1.3f, -.9f, p.x + p.z * .6f)));
  }
  float fr = powf(1 - cl(-dot(n, d), 0, 1), 4); c = mul(c, (.55f + .45f * fr) * (.35f + .65f * ao)); return mul(c, expf(-fmaxf(0, t - 3.6f) * .28f));
}

int main(int c, char **a) {
  int W = atoi(a[2]), H = atoi(a[3]); unsigned char *out = malloc((size_t)W * H * 3); int mt = !strcmp(a[1], "mountains"); scene = !strcmp(a[1], "rings") ? 1 : 2;
  if (mt) terrain();
  dispatch_apply(H, dispatch_get_global_queue(0, 0), ^(size_t y) {
    for (int x = 0; x < W; x++) {
      V s = v(0, 0, 0); for (int k = 0; k < 4; k++) {
        float X = (2 * (x + .25f + .5f * (k & 1)) - W) / H, Y = (H - 2 * (y + .25f + .5f * (k >> 1))) / H;
        if (mt) s = add(s, mountains(X, Y));
        else { V o = scene == 1 ? v(0, .15f, -4.2f) : v(0, 1.75f, -4.4f), f = norm(sub(scene == 1 ? v(0, 0, 0) : v(-.05f, -.06f, 0), o)), r = norm(cross(v(0, 1, 0), f)), u = cross(f, r);
          s = add(s, shade(o, norm(add(add(mul(f, 2.35f), mul(r, X)), mul(u, Y))), 0)); }
      }
      const float bg[3] = {5, 10, 18}, *q = &s.x;
      for (int k = 0; k < 3; k++) { float e = powf(1 - expf(-1.5f * q[k] / 4), mt ? .95f : .9f), g = hash(y * W + x, 5) - .5f; out[(y * W + x) * 3 + k] = cl(bg[k] + (250 - bg[k]) * e + g * 2.4f * (e > .004f), 0, 255); }
    }
  });
  FILE *o = fopen(a[4], "wb"); fprintf(o, "P6 %d %d 255\n", W, H); fwrite(out, 3, (size_t)W * H, o); fclose(o); return 0;
}
