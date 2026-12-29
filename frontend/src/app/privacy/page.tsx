import { LegalPage, PROVIDER, type LegalSection } from "@/features/legal/legal-page";

export const metadata = { title: "Privacy Policy", description: "How AEGIS handles information on its website, demo and services." };

const SECTIONS: LegalSection[] = [
  { title: "Information collected on this website", paragraphs: [
    "You can read this website without creating an account. The website does not set advertising or analytics cookies and does not track you across other sites. The contact form does not send or store what you type: it prepares a message in your browser, which you choose whether to send from your own email application. Like almost every website, the servers and hosting providers that deliver these pages may automatically record technical information, such as your IP address, browser type, the pages requested and the time of the request, to deliver the site, keep it secure and investigate abuse.",
    "If you write to us, we receive what you choose to include, such as your name, email address, company and message, and we use it to reply, to keep a record of the conversation and to follow up on your enquiry.",
  ] },
  { title: "Information handled by the demo and the Service", paragraphs: [
    "The demo is a separate application that runs on simulated, fictional data. Please do not enter real personal, customer or confidential information into it. Where an organization uses AEGIS to protect its own systems, the Service processes security information that the organization chooses to send, which can include account identifiers, IP addresses, device and browser details, login attempts, requests and records of actions and approvals. The design rejects or masks passwords, card numbers and session tokens as events arrive, although no automated filter is perfect and you should not send such information to us.",
    "In that case the organization decides what is collected and why. It is responsible for informing the people concerned, for having a lawful basis and any consent required, and for answering their requests. We process the information to provide the Service on its behalf, under its instructions and any written agreement with it.",
  ] },
  { title: "How information is used and shared", paragraphs: [
    "We use information to provide, operate, secure and improve the Service, to detect and investigate abuse, to communicate with you and to meet legal obligations. Automated analysis and artificial intelligence are used to find and explain suspicious activity, and their results can be wrong. We do not sell personal information. We share it only with providers who help us run the website and the Service, such as hosting and infrastructure providers; with the organization whose systems are being protected; when the law, a court or an authority requires it; to protect rights, safety and security; or as part of a merger, acquisition or transfer of the business.",
  ] },
  { title: "Storage, transfer and retention", paragraphs: [
    "Information may be processed in countries other than your own, where the law may offer different protection. We keep it only as long as needed for the purposes above, for the period agreed with the organization concerned, or as the law requires. Records of security decisions are designed to be added to and not edited, so that they remain trustworthy for audit, and may therefore be kept for the whole agreed period.",
  ] },
  { title: "Security", paragraphs: [
    "We work to protect information with technical and organizational safeguards, and we treat security as central to what we build. No method of transmission or storage is completely secure, so we cannot guarantee absolute security. You share information at your own risk and must protect your own devices, accounts and passwords. We accept no liability for unauthorized access, loss or disclosure caused by attacks, by third-party providers, by your own acts or omissions, or by events beyond our reasonable control.",
  ] },
  { title: "Your rights", paragraphs: [
    "Depending on where you live, you may have the right to ask for access to your personal information, to have it corrected or deleted, to object to or restrict its use, to receive a copy of it and to complain to a data protection authority. You can contact us using the details below. We may need to confirm your identity first. If your information reached us through an organization that uses AEGIS, please contact that organization, which controls it; we will help it respond where we are required to.",
  ] },
  { title: "Children and changes", paragraphs: [
    "The website and the Service are intended for businesses and are not directed at children, and we do not knowingly collect their information. We may update this policy by publishing a new version on this page with a new date. Continuing to use the website or the Service after an update means you have been given notice of the new version.",
  ] },
];

export default function Privacy() {
  return <LegalPage title="Privacy Policy" updated="29 December 2026" intro={`This policy explains what information ${PROVIDER} handles through its website, demo and services, why it is handled and what choices you have. By using them you acknowledge this policy. It should be read together with our Terms and Conditions.`} sections={SECTIONS} other={{ href: "/terms", label: "Terms and Conditions" }} />;
}
