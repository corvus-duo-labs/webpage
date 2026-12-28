import { todo } from "./placeholders";
import { formIsConnected, site } from "./site";

// Starting drafts that describe what this website does today. Have them
// reviewed by someone qualified before removing `draft`.
export const legal = {
  draft: true,
  updated: todo("EFFECTIVE DATE"),
  privacy: [
    { title: "Who we are", body: `This website is run by Corvus Duo Labs (${todo("LEGAL ENTITY AND REGISTRATION DETAILS, IF APPLICABLE")}).` },
    { title: "What we collect", body: "When you use the contact form or email us, we receive your name, email address and message, and your company if you add it. Our hosting provider, GitHub, logs visitor IP addresses for security. We do not use analytics or advertising trackers on this site." },
    { title: "Why we use it", body: "Only to read your enquiry, reply to you and discuss a possible project." },
    { title: "Who handles it", body: `${formIsConnected ? "Web3Forms delivers messages from the contact form to our inbox. " : ""}Our email is provided by ${todo("EMAIL PROVIDER")}, and the site is hosted by GitHub Pages. We do not sell your information.` },
    { title: "How long we keep it", body: todo("RETENTION PERIOD FOR ENQUIRIES") },
    { title: "Your choices", body: `You can ask to see, correct or delete your information by writing to ${site.email}.` },
  ],
  terms: [
    { title: "About this website", body: "The site describes Corvus Duo Labs and its work. It is general information, not an offer or a contract." },
    { title: "Working with us", body: "Project terms, including scope, cost, confidentiality and ownership, are set out in a separate written agreement." },
    { title: "Content", body: "Text, images and the Corvus Duo Labs logo on this site may not be reused without permission." },
    { title: "Links", body: "We are not responsible for the content of other websites we link to." },
    { title: "Governing law", body: todo("GOVERNING LAW AND JURISDICTION") },
  ],
};
