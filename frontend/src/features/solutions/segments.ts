/** Intended customer segments. The homepage uses `name`, `need` and `signals`. */
export const SEGMENTS = [
  {
    id: "e-commerce", name: "E-commerce platforms",
    need: "Customer accounts and checkout are targets, and blocking the wrong visitor costs a sale.",
    signals: ["Failed logins climbing", "Sign-in from a new device", "Account email changed"],
    scenario: [
      "It is the night before a big sale. Someone starts trying stolen passwords against shopper accounts.",
      "AEGIS would gather the attempts, show which accounts were reached and recommend ending those sessions.",
      "The on-call shop manager sees who is affected before deciding, so real shoppers are not shut out blindly.",
    ],
  },
  {
    id: "financial", name: "Financial institutions",
    need: "Every action on an account may need to be explained later, sometimes long after it happened.",
    signals: ["Unusual payout request", "Admin role granted", "Large data export"],
    scenario: [
      "An administrator role is granted outside working hours, followed by a large export of records.",
      "AEGIS would connect the two, state what it does not know and recommend locking the account.",
      "A named approver decides. Months later, the trail shows what they saw and why the action was taken.",
    ],
  },
  {
    id: "enterprise", name: "Enterprise technology teams",
    need: "Many systems, many alerts and too few people to investigate them all.",
    signals: ["New access key created", "Logging disabled", "Request for a secret file"],
    scenario: [
      "A new access key appears and, minutes later, logging is switched off on one system.",
      "AEGIS would assemble a single case from both signals instead of two unrelated alerts.",
      "The system owner approves or rejects the response and keeps control of what changes in production.",
    ],
  },
] as const;
