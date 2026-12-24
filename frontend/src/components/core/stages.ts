export const STAGES = [
  { name: "Watch", by: "AI", text: "Fixed rules and agents look at logins and requests, day and night.", output: "An alarm with the events that raised it" },
  { name: "Investigate", by: "AI", text: "Agents gather related events, build a timeline and weigh other explanations.", output: "A timeline with linked evidence" },
  { name: "Explain", by: "AI", text: "The finding is written in plain words, including what is not yet known.", output: "A short brief a person can act on" },
  { name: "Approve", by: "You", text: "A named person says yes or no. Without that, nothing consequential happens.", output: "A signed decision" },
  { name: "Record", by: "AI", text: "The action is checked and every step goes into a log that only grows.", output: "An accountability trail" },
] as const;
