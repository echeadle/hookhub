export type HookCategory =
  | "security"
  | "quality"
  | "notifications"
  | "workflow"
  | "observability"
  | "other";

export type Hook = {
  id: string;
  name: string;
  category: HookCategory;
  description: string;
  repoUrl: string;
  author?: string;
};

export const hooks: Hook[] = [
  {
    id: "file-guard",
    name: "File Guard",
    category: "security",
    description:
      "Prevents Claude from modifying sensitive files like .env, secrets, and credentials. Blocks writes to protected paths before they happen.",
    repoUrl: "https://github.com/carlrannaberg/claudekit",
    author: "carlrannaberg",
  },
  {
    id: "command-firewall",
    name: "Command Firewall",
    category: "security",
    description:
      "Intercepts shell commands at PreToolUse and blocks dangerous patterns like rm -rf, curl | bash, and sudo escalation.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
  },
  {
    id: "auto-lint",
    name: "Auto Lint",
    category: "quality",
    description:
      "Runs ESLint or Prettier on every file Claude writes. Fails the tool use if linting errors are found, forcing a clean output.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    author: "karanb192",
  },
  {
    id: "test-enforcer",
    name: "Test Enforcer",
    category: "quality",
    description:
      "PostToolUse hook that runs your test suite after any source file is edited. Surfaces failures immediately so Claude can fix them.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
  },
  {
    id: "typescript-type-check",
    name: "TypeScript Type Check",
    category: "quality",
    description:
      "Runs tsc --noEmit after every file write. Blocks completion if type errors are introduced, keeping the codebase type-safe.",
    repoUrl: "https://github.com/johnlindquist/claude-hooks",
    author: "johnlindquist",
  },
  {
    id: "desktop-notify",
    name: "Desktop Notify",
    category: "notifications",
    description:
      "Sends a native desktop notification when Claude finishes a session. Works on macOS via osascript and Linux via notify-send.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    author: "karanb192",
  },
  {
    id: "slack-notify",
    name: "Slack Notify",
    category: "notifications",
    description:
      "Posts a Slack message when Claude's session ends, including a summary of files changed. Great for async team awareness.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
  },
  {
    id: "auto-commit",
    name: "Auto Commit",
    category: "workflow",
    description:
      "Automatically stages and commits changes after each Claude session stops. Generates a commit message from the session summary.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    author: "karanb192",
  },
  {
    id: "task-tracker",
    name: "Task Tracker",
    category: "workflow",
    description:
      "Syncs Claude's TodoWrite tool calls to a local markdown file, giving you a persistent record of tasks across sessions.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
  },
  {
    id: "session-logger",
    name: "Session Logger",
    category: "observability",
    description:
      "Appends a structured JSON log entry for every tool call, capturing tool name, inputs, and timestamp for full audit trails.",
    repoUrl: "https://github.com/johnlindquist/claude-hooks",
    author: "johnlindquist",
  },
  {
    id: "cost-tracker",
    name: "Cost Tracker",
    category: "observability",
    description:
      "Reads token usage from Stop events and accumulates a running cost estimate in a local CSV file per project.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
  },
  {
    id: "awesome-claude-hooks",
    name: "Awesome Claude Code",
    category: "other",
    description:
      "Curated community list of hooks, skills, plugins, and Claude Code resources. A great starting point for discovering what's possible.",
    repoUrl: "https://github.com/hesreallyhim/awesome-claude-code",
    author: "hesreallyhim",
  },
];
