import { LegalPage, PROVIDER, type LegalSection } from "@/features/legal/legal-page";

export const metadata = { title: "Terms and Conditions", description: "The terms that govern use of the AEGIS website, demo and services." };

const SECTIONS: LegalSection[] = [
  { title: "Acceptance of these terms", paragraphs: [
    `These Terms and Conditions form a binding agreement between you and ${PROVIDER} ("AEGIS", "we", "us"). They apply to this website, the demo, the software, any library or integration, and every related service (together, the "Service"). By visiting the website, opening the demo, installing or integrating any part of the Service, or otherwise using it, you confirm that you have read, understood and accepted these terms in full. If you use the Service for a company or other organization, you confirm that you have the authority to bind it, and "you" includes that organization. If you do not agree with any part of these terms, your only remedy is to stop using the Service.`,
  ] },
  { title: "Artificial intelligence and its limits", paragraphs: [
    "The Service relies on artificial intelligence and automated analysis. AI can and does make mistakes. It may fail to detect an attack, report harmless activity as a threat, attribute activity to the wrong person or source, produce an explanation that is incomplete or inaccurate, or recommend an action that is unsuitable for your situation. New and unusual attacks may pass undetected. Every output of the Service, including alerts, findings, explanations, confidence statements and recommendations, is information to assist your own judgment. It is not a guarantee, a certification, or professional, legal or compliance advice.",
    "You must review the output of the Service before relying on it. The decision to approve, reject, configure, automate or ignore any action is yours alone, and so are its consequences. This includes blocked customers, ended sessions, interrupted business, missed attacks and any action carried out within limits that you or your users configured.",
  ] },
  { title: "Our approach to security", paragraphs: [
    "We take security seriously. The Service is designed with strong AI, human approval for consequential actions, a record of decisions and safeguards intended to protect the information it handles, and we work to keep it as secure and reliable as we reasonably can. No software, network or AI system is completely secure or free from errors, however. We do not promise that the Service will prevent every attack, intrusion, fraud, data loss or outage, and our security efforts do not create any warranty or make us an insurer of your systems, data, money or business.",
  ] },
  { title: "Your responsibilities", paragraphs: [
    "You are solely responsible for your own systems, data, customers and legal obligations. You must keep your own security controls, backups, monitoring, incident response plans and qualified staff. The Service is an additional layer and must never be your only protection. You are responsible for correct installation and configuration, for choosing who may approve actions, for protecting account credentials, for keeping your software up to date and for everything done through your accounts.",
    "You are also responsible for having every right, notice and consent needed to send information to the Service and to monitor the systems and people concerned. You may use the Service only on systems you own or are authorized to protect. You must not use it to attack others, to break any law, to interfere with the Service, to copy or reverse engineer it, or to resell it without written permission.",
  ] },
  { title: "No warranties", paragraphs: [
    'The Service is provided "as is" and "as available", with all faults and without warranties of any kind, whether express, implied or statutory. We disclaim all implied warranties, including merchantability, fitness for a particular purpose, accuracy, non-infringement, uninterrupted availability and freedom from errors or harmful components. No statement on the website, in documentation, in a demonstration or in a conversation creates a warranty unless it is expressly set out in a written agreement signed by us. Demonstrations use simulated, fictional data and do not show the results you should expect.',
  ] },
  { title: "Limitation of liability", paragraphs: [
    `${PROVIDER}, its founders, employees, contractors, partners and suppliers accept no responsibility and no liability for any loss or damage arising from or connected with the Service or your inability to use it. This includes direct, indirect, incidental, special, consequential, exemplary and punitive damages; lost profits, revenue, savings, goodwill or data; business interruption; security breaches, cyberattacks, fraud and account takeover; errors, omissions or delays of the AI; actions taken or not taken; and claims by your customers, partners, regulators or any other third party. This applies whatever the legal basis of the claim, including contract, tort, negligence or statute, and even if we were told that such loss was possible. The risk of using the Service rests with you.`,
  ] },
  { title: "No refunds, fines or compensation", paragraphs: [
    "All fees are final and non-refundable, including for partial periods, unused features, dissatisfaction, errors of the AI, security incidents, interruptions, suspension or termination. We will not pay, reimburse or contribute to any compensation, damages, service credit, fine, penalty, regulatory charge, ransom, legal fee or settlement, whether it is imposed on you or claimed by someone else.",
  ] },
  { title: "Indemnity", paragraphs: [
    "You agree to defend, indemnify and hold harmless AEGIS and everyone acting for it against all claims, losses, fines, penalties, costs and legal fees arising from your use of the Service, your systems or data, your decisions and configurations, your breach of these terms or of any law, or any dispute between you and your customers, staff or other third parties.",
  ] },
  { title: "Third-party services", paragraphs: [
    "The Service may depend on or link to services run by others, such as hosting, networks, identity and cloud providers. We do not control them and are not responsible for their availability, security, content or conduct. Your use of them is governed by their own terms.",
  ] },
  { title: "Ownership", paragraphs: [
    "The Service, including its software, design, text, graphics, models and name, belongs to AEGIS or its licensors. These terms give you a limited, revocable, non-transferable permission to use it as intended. All other rights are reserved. You keep your rights in the information you provide, and you give us the permission needed to process it in order to operate, protect and improve the Service.",
  ] },
  { title: "Suspension, changes and termination", paragraphs: [
    "We may change, limit, suspend or end all or part of the Service, or your access to it, at any time, including when we believe these terms have been broken or a security risk exists, and we are not liable for doing so. We may update these terms by publishing a new version on this page. Continuing to use the Service after that means you accept the new version. The sections on AI limits, warranties, liability, refunds, indemnity and disputes continue to apply after your use ends.",
  ] },
  { title: "Disputes and general provisions", paragraphs: [
    "These terms are governed by the laws of the country in which AEGIS is established, and its courts have jurisdiction. Any claim must be brought within six months of the event giving rise to it, and only on an individual basis, not as part of a class or group action. If any provision is found unenforceable, it is limited to the smallest extent necessary and the rest remains in force. Failing to enforce a provision is not a waiver of it. These terms, with any signed written agreement, are the whole agreement about the Service; where the two conflict, the signed agreement applies.",
  ] },
];

export default function Terms() {
  return <LegalPage title="Terms and Conditions" updated="29 December 2026" intro="Please read these terms carefully. They explain that AI can make mistakes, that you remain responsible for your systems and decisions, and that our responsibility to you is excluded." sections={SECTIONS} other={{ href: "/privacy", label: "Privacy Policy" }} />;
}
