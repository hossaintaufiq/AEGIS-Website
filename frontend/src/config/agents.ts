/** A copy of the agent list in the main app. Update both when agents change. */
export type AgentKey = "command" | "sentinel" | "pathfinder" | "vulncore" | "investigator" | "guardian" | "recovery" | "oracle";

export const AGENTS: Record<AgentKey, { name: string; role: string; description: string }> = {
  command: { name: "Command", role: "Orchestrator", description: "Orchestrates agents, assigns tasks and enforces workflow policy." },
  sentinel: { name: "Sentinel", role: "Detection", description: "Monitors incoming events and detects suspicious behavior." },
  pathfinder: { name: "Pathfinder", role: "Asset context", description: "Maintains asset and exposure context." },
  vulncore: { name: "VulnCore", role: "Vulnerability analysis", description: "Assesses vulnerabilities and configuration weaknesses." },
  investigator: { name: "Investigator", role: "Investigation", description: "Correlates events and builds the incident timeline." },
  guardian: { name: "Guardian", role: "Response", description: "Proposes policy-compliant containment actions." },
  recovery: { name: "Recovery", role: "Verification", description: "Verifies fixes and post-incident health." },
  oracle: { name: "Oracle", role: "Threat intelligence", description: "Enriches findings with threat intelligence." },
};

export const AGENT_ORDER: AgentKey[] = ["command", "sentinel", "pathfinder", "vulncore", "investigator", "guardian", "recovery", "oracle"];
