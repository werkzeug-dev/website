export const repo = "https://github.com/werkzeug-dev/hardened-skills";
export const blob = `${repo}/blob/main`;

export const parts = [
  ["example", "an example"],
  ["layers", "two layers"],
  ["capabilities", "capabilities"],
  ["risk", "risk classes"],
  ["consent", "consent"],
  ["enforcement", "enforcement levels"],
  ["try", "try it"],
  ["implementations", "implementations"],
  ["limits", "what it does not do"],
  ["governance", "status and governance"],
] as const;

export const exampleManifest = `---
name: research
description: Investigate a question against high-trust
  primary sources and capture the findings as a Markdown
  file in the repo.
hardened:
  version: "0.1.0"
  source:
    repo: "https://github.com/mattpocock/skills"
    path: "skills/engineering/research"
    license: "MIT"
  capabilities:
    read: ["$REPO_ROOT/**"]
    write: ["$REPO_ROOT/**/*.md"]
    network: ["public"]
    provider: ["search"]
  files:
    SKILL.md: "sha256:985569f1…28e4"
    LICENSE: "sha256:0e7ac423…dbb5"
    agents/openai.yaml: "sha256:9b4c470d…4d0d"
  hardened-by: { tool: "amboss@0.1.0", by: "claude" }
---`;

export const tryCommands = `# python checker
uv run --locked python implementations/python/hardened_skills.py examples/outline
uv run --locked python implementations/python/check.py

# amboss, the rust reference implementation
cargo run --locked -p amboss -- inspect examples/outline`;

export const capabilities = [
  ["read", "files the skill, and every command it starts, may read."],
  [
    "write",
    "files the skill may change. changes come back for one review before they reach your files.",
  ],
  [
    "git",
    "read: history and diffs. local: branches and commits in a private copy. push: update your remotes (outward).",
  ],
  [
    "run",
    "project-code: run any code inside the grants. install: add dependencies. scripts: the skill’s own pinned scripts. agents: start agents outside the session (outward).",
  ],
  ["tools", "named programs, or pinned packages the harness installs after consent."],
  [
    "network",
    "hosts the skill may reach without your credentials: named hosts, public, or localhost.",
  ],
  [
    "provider",
    "search: web search run by the model provider or a search service. only the query text leaves.",
  ],
  [
    "browser",
    "isolated: a browser with none of your sign-ins. session: your signed-in browser on granted sites (outward).",
  ],
  [
    "services",
    "your accounts and local apps, reached through a broker that holds the credentials the run never sees.",
  ],
] as const;

export const riskClasses = [
  [
    "outward",
    "git push, starting agents, your browser session, any service with write or spend, or a local app that can run code.",
  ],
  [
    "exec",
    "running project code, installing, running scripts, any tool, or instructions that apply to the whole session.",
  ],
  [
    "network",
    "any host, including localhost, a search provider, an isolated browser, or read-only services.",
  ],
  ["local-write", "any write path, or local git history."],
  ["read-only", "everything else."],
] as const;

export const askAgain = [
  "a grant is no longer covered by what you agreed to.",
  "the context, activation or enforcement level changes.",
  "the manifest digest changes. it shows the diff of every changed file.",
  "a binding, the signer, or the installed tool artifacts change.",
  "a skill it lists resolves to a different digest.",
  "the skill starts asking you questions where it did not before.",
];

export const isolated = [
  ["i1", "read confinement across the whole filesystem"],
  ["i2", "writes go to a private copy"],
  ["i3", "nothing the run writes can execute later"],
  ["i4", "network confined at the network layer"],
  ["i5", "none of your credentials in the run"],
  ["i6", "no escape through process-launching services"],
  ["i7", "no config or hooks run while results are applied"],
  ["i8", "history shows only readable paths"],
  ["i9", "services brokered, outward actions confirmed"],
  ["i10", "one review of all changes"],
  ["i11", "every process ends with the run"],
] as const;

export const status = [
  ["manifest and directory cases", "tested", "tested"],
  ["single values, incl. public suffixes", "tested", "tested"],
  ["forbidden targets and risk classes", "tested", "tested"],
  ["glob and path resolution", "tested", "outside scope"],
  ["command matching and consent", "tested", "outside scope"],
  ["registry digest, risk and context", "compared", "compared"],
  ["isolated decisions", "partial macos tests", "no runtime"],
  ["publisher signatures", "unverified", "unverified"],
] as const;

export const limits = [
  "a digest detects a change against a trusted copy. it does not tell you who published the skill.",
  "a valid manifest does not prove the instructions are safe.",
  "a loader that ignores the manifest enforces nothing.",
  "a host allowlist does not control what is sent to that host.",
  "a compromised harness can misreport any result.",
  "no implementation in the repository has passed an independent security audit.",
];

export const releaseCriteria = [
  "two independent validators and two host integrations, reproducible",
  "complete tests for every mandatory rule",
  "at least 100 skills from several publishers, with task results",
  "permission comprehension tests with users",
  "an independent security review and a published threat model",
  "a release candidate and a 30-day public comment period",
];
