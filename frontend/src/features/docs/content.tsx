import type { ReactNode } from "react";
import Link from "next/link";
import { LOGIN_URL } from "@/config/app";

export interface Doc { slug: string; title: string; summary: string; body: ReactNode }

const Table = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <div tabIndex={0} className="overflow-x-auto">
    <table className="w-full min-w-md text-left">
      <thead><tr>{head.map((h) => <th key={h} className="border-b border-ink/40 py-2 pr-4 font-semibold text-ink">{h}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className="border-b border-line py-2 pr-4 align-top">{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);
const Code = ({ children }: { children: string }) => <pre tabIndex={0} className="overflow-x-auto rounded-xl border border-line bg-surface p-4 font-mono text-xs leading-relaxed text-ink">{children}</pre>;
const Note = ({ children }: { children: ReactNode }) => <p className="rounded-lg border border-amber bg-amber/20 px-4 py-3 text-ink">{children}</p>;
const A = ({ href, children }: { href: string; children: ReactNode }) => <Link href={href} className="text-ink underline">{children}</Link>;

export const DOCS: Doc[] = [
  {
    slug: "start", title: "Try the demo", summary: "Two ways to see AEGIS, both on simulated data.",
    body: (<>
      <Note>Both demos run on simulated data in your browser. Neither performs a real scan or action.</Note>
      <h2>The two-minute demo</h2>
      <p>Open the <A href="/demo">demo on this site</A>. No account is needed.</p>
      <ol>
        <li>Choose <strong>Login attack</strong> or <strong>SQL injection</strong>.</li>
        <li>Read what the agents found, and what they say they do not know.</li>
        <li>Type your name, then approve or reject the action.</li>
        <li>Check the audit trail beside the case.</li>
      </ol>
      <h2>The full product demo</h2>
      <p>Open the <A href={LOGIN_URL}>sign-in page</A>, pick a demo account and choose <strong>Sign in with SSO</strong>. The sign-in is simulated, so there is nothing else to enter.</p>
      <ol>
        <li>As <strong>Client Admin</strong>, open the overview and read why the posture score is what it is.</li>
        <li>Open an incident and follow its evidence links.</li>
        <li>Switch to <strong>Approver</strong> from the account menu and decide a waiting action.</li>
        <li>Switch back and find the decision in the audit log.</li>
      </ol>
      <p>Press <code>Ctrl/Cmd + Shift + D</code> for a guided tour, or <code>Ctrl/Cmd + K</code> to jump to any page. <strong>Reset demo</strong> in the account menu restores the starting state.</p>
    </>),
  },
  {
    slug: "approvals", title: "Approvals and actions", summary: "What needs a signature, and what AEGIS can never do.",
    body: (<>
      <p>Agents propose. A policy that you set decides who must approve, by action and by how critical the system is. Nothing consequential runs without that approval.</p>
      <h2>Default rules</h2>
      <Table head={["Action", "Risk", "Default"]} rows={[
        ["Alert the security team", "None", "Automatic"],
        ["End a user's sessions", "Low", "One approval"],
        ["Block an IP for one hour", "Medium", "One approval"],
        ["Lock an account", "Medium", "One approval"],
        ["Remove admin rights", "High", "Two approvals"],
        ["Delete data or change infrastructure", "Very high", "Never available"],
      ]} />
      <h2>Rules that always hold</h2>
      <ul>
        <li>Nobody can approve their own request.</li>
        <li>A rejection needs a written reason.</li>
        <li>The stop switch blocks every decision and action while it is on.</li>
        <li>Each proposal states its impact and how to undo it.</li>
      </ul>
    </>),
  },
  {
    slug: "connect", title: "Connect your system", summary: "What you provide, in what order, and the event format.",
    body: (<>
      <Note>This is the planned design. No live connector, SDK or ingestion endpoint is published yet, and names may change.</Note>
      <h2>What you provide</h2>
      <Table head={["Input", "Access", "What AEGIS gets"]} rows={[
        ["SDK or ingestion key", "Send only", "Business events such as logins, refunds and exports"],
        ["Log shipper (Fluent Bit or Vector)", "Send only", "Web server and application logs"],
        ["Identity provider", "Read", "Sign-ins and admin changes"],
        ["Cloud account", "Read", "Audit logs and a resource list"],
        ["Security tools", "Read", "Firewall, edge and endpoint alerts"],
        ["Action key (optional)", "Narrow write", "End a session or block an IP. Off by default"],
        ["Asset list and approval policy", "Document", "What is critical and who may approve"],
      ]} />
      <h2>Order of setup</h2>
      <ol>
        <li>Give written permission to monitor, sign a data processing agreement and agree retention.</li>
        <li>List your important systems and who may approve actions.</li>
        <li>Connect identity and cloud accounts with read-only access.</li>
        <li>Add the SDK or a log shipper, then any security tools.</li>
        <li>Run watch-only until you trust the results.</li>
        <li>Enable response actions one at a time, with a separate key.</li>
      </ol>
      <p>You can revoke any key at any time. AEGIS then reports which coverage you lost.</p>
      <h2>Event format</h2>
      <p>Every source is converted to one shape. Your organization is set by the server from your key, not by the event.</p>
      <Code>{`{
  "event_id": "e_161",
  "time": "2026-12-22T09:38:12Z",
  "type": "login.success",
  "actor":  { "user_id": "u_4821" },
  "source": { "ip": "203.0.113.42", "device_id": "d_new" },
  "target": { "asset": "web-login" },
  "outcome": "success"
}`}</Code>
    </>),
  },
  {
    slug: "roles", title: "Roles and access", summary: "Who can see and approve what.",
    body: (<>
      <h2>Your team</h2>
      <Table head={["Area", "Client Admin", "Security Analyst", "Approver", "Auditor"]} rows={[
        ["Overview", "View", "View", "View", "View"],
        ["Incidents", "Manage", "Manage", "View", "No"],
        ["Approvals", "Decide", "Request", "Decide", "No"],
        ["Events and agents", "View", "View", "No", "No"],
        ["Assets and integrations", "Manage", "View", "No", "No"],
        ["Policies", "Manage", "View", "View", "View"],
        ["Reports", "Create", "Create", "View", "View, export"],
        ["Audit log", "View, export", "No", "No", "View, export"],
        ["Team, settings and keys", "Manage", "No", "No", "No"],
      ]} />
      <h2>AEGIS staff</h2>
      <p>Staff see plans, counts and system health, not your incidents or events. To look inside your workspace they must start a support session with a reason and a time limit. It is read-only and appears in your audit log.</p>
    </>),
  },
  {
    slug: "data", title: "Your data", summary: "What is collected, what is never kept and who can see it.",
    body: (<>
      <Note>These are design requirements for the live service, which is still being built.</Note>
      <h2>Never stored</h2>
      <p>Passwords, card numbers and session tokens. They are rejected or masked as events arrive. Send user IDs instead of names or email addresses where you can.</p>
      <h2>Protection</h2>
      <ul>
        <li>Data, keys and credentials are separate for each client.</li>
        <li>Data is encrypted in transit and at rest.</li>
        <li>Keys live in a secret store, never in code or logs.</li>
        <li>Each connection gets only the access it needs.</li>
      </ul>
      <h2>Retention</h2>
      <p>How long each kind of data is kept is agreed in writing before anything is connected. It is deleted when the term ends, when you ask or when you leave.</p>
      <h2>Text in your logs</h2>
      <p>Attackers can write text into logs. Agents treat everything they read there as data, never as an instruction.</p>
    </>),
  },
];
