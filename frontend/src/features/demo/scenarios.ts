/** Scripted, simulated attacks. The same clicks always give the same result. */
export interface Scenario {
  key: "login" | "sql";
  tab: string;
  chart: { title: string; limit: number; normal: string; values: number[] };
  watch: { title: string; text: string; log: string };
  investigate: { title: string; text: string; evidence: { id: string; fact: string }[] };
  explain: { title: string; summary: string; unknown: string };
  approve: { action: string; impact: string; undo: string };
  result: string;
}

const quiet = [2, 3, 4, 3, 4, 2, 3, 4, 3, 4, 2, 3, 4, 3, 4, 2, 3, 4, 3, 4, 2, 3, 4, 3];
export const LOGIN_BARS = [...quiet, 10, 18, 27, 31, 40, 49, 53, 56, 53, 55, 57, 54, 56, 58, 55, 57, 53, 55, 57, 54, 56, 58, 55, 57];
const SQL_BARS = [...quiet.map((v) => (v > 3 ? 1 : 0)), 3, 5, 9, 14, 13, 18, 22, 20, 24, 23, 26, 21, 25, 24, 27, 22, 26, 25, 23, 24, 26, 25, 27, 26];

export const SCENARIOS: Scenario[] = [
  {
    key: "login",
    tab: "Login attack",
    chart: { title: "Failed logins per minute", limit: 10, normal: "Normal is under 10", values: LOGIN_BARS },
    watch: { title: "Failed logins are climbing fast", text: "It is 3:12 am at Sample Store. Failed logins were steady all night, then jumped. The watching agent flags it straight away.", log: "Watching agent flagged unusual activity" },
    investigate: {
      title: "Fourteen addresses, one pattern", text: "The investigating agent ties the failures together. Every finding points at an event you can open.",
      evidence: [
        { id: "e_101", fact: "14 addresses are trying one password after another" },
        { id: "e_161", fact: "2 accounts were signed in from devices never seen before" },
        { id: "e_162", fact: "The same list of email addresses is used by every source" },
      ],
    },
    explain: { title: "What happened, in plain words", summary: "Someone is testing stolen passwords against your customers' accounts. Two of them worked.", unknown: "Where the passwords were stolen from. Nothing points to a leak from Sample Store." },
    approve: { action: "Block 14 addresses and reset 2 passwords", impact: "The two customers must choose a new password. Other customers are not affected.", undo: "Blocks end after one hour and can be lifted earlier." },
    result: "14 addresses blocked and 2 passwords reset. Failed logins are back under 10 a minute.",
  },
  {
    key: "sql",
    tab: "SQL injection",
    chart: { title: "Requests carrying database code per minute", limit: 2, normal: "Normal is under 2", values: SQL_BARS },
    watch: { title: "Database code is arriving in your search box", text: "It is 3:12 am at Sample Store. Requests to the product search suddenly contain database commands. The watching agent flags it.", log: "Watching agent flagged database code in requests" },
    investigate: {
      title: "Someone is probing the product search", text: "The investigating agent checks what was sent and what came back.",
      evidence: [
        { id: "e_204", fact: "3 addresses are sending database commands to /search" },
        { id: "e_219", fact: "Error pages rose at the same minute" },
        { id: "e_233", fact: "No unusually large response has left the server" },
      ],
    },
    explain: { title: "What happened, in plain words", summary: "Someone is trying to make your database run their commands through the search box. There is no sign that it has worked.", unknown: "Whether the search page is actually vulnerable. An attempt is not proof of a weakness." },
    approve: { action: "Block 3 addresses for one hour", impact: "Only those addresses lose access. The shop stays open.", undo: "Blocks end after one hour and can be lifted earlier." },
    result: "3 addresses blocked for one hour. A task to check the search code is opened for your developers.",
  },
];
