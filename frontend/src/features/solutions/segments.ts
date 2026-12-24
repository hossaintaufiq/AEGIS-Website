/** Intended customer segments. The homepage uses `name`, `need` and `signals`. */
export const SEGMENTS = [
  {
    id: "e-commerce", name: "E-commerce platforms",
    need: "Customer accounts and checkout are targets, and blocking the wrong visitor costs a sale.",
    signals: ["Failed logins climbing", "Sign-in from a new device", "Account email changed"],
    protect: "Shopper accounts, checkout and the customer database.",
    activity: "Stolen passwords tried against many accounts the night before a sale.",
    assist: "Would gather the attempts, show which accounts were reached and suggest ending those sessions.",
    approval: "The shop manager sees who is affected before anything is blocked, so real shoppers are not shut out blindly.",
  },
  {
    id: "financial", name: "Financial institutions",
    need: "Every action on an account may need to be explained later, sometimes long after it happened.",
    signals: ["Unusual payout request", "Admin role granted", "Large data export"],
    protect: "Accounts, payouts and records that have to stay accountable.",
    activity: "An administrator role granted outside working hours, followed by a large export.",
    assist: "Would connect the two events, state what is unknown and suggest locking the account.",
    approval: "A named approver decides, and high-impact actions can require a second person.",
  },
  {
    id: "enterprise", name: "Enterprise technology teams",
    need: "Many systems, many alerts and too few people to investigate them all.",
    signals: ["New access key created", "Logging disabled", "Request for a secret file"],
    protect: "Production systems, access keys and internal services.",
    activity: "A new access key appears and, minutes later, logging is switched off.",
    assist: "Would build one case from both signals instead of two unrelated alerts.",
    approval: "The system owner approves or rejects, and keeps control of what changes in production.",
  },
] as const;
