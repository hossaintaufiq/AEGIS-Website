/** Plans. Put a price string in `price` once pricing is decided. */
export interface Plan { name: string; price: string; forWho: string; recommended?: boolean }

export const PLANS: Plan[] = [
  { name: "Starter", price: "Contact for pricing", forWho: "One site and a small team that wants a second pair of eyes on logins and requests." },
  { name: "Business", price: "Contact for pricing", forWho: "Growing platforms that need clear approvals and a record they can show.", recommended: true },
  { name: "Enterprise", price: "Contact for pricing", forWho: "Organizations with several teams, stricter review or private deployment needs." },
];

/** Proposed scope. Confirm before it is offered to anyone. */
export const COMPARISON: { feature: string; plans: [string, string, string] }[] = [
  { feature: "Five-stage workflow", plans: ["Included", "Included", "Included"] },
  { feature: "Named human approval", plans: ["Included", "Included", "Included"] },
  { feature: "Accountability trail", plans: ["Included", "Included", "Included"] },
  { feature: "Two-person approval", plans: ["Not included", "Included", "Included"] },
  { feature: "Roles for analysts, approvers and auditors", plans: ["Not included", "Included", "Included"] },
  { feature: "Private deployment", plans: ["Not included", "Not included", "To be agreed"] },
];
