export type ProjectSlug =
  | "tournament-registration"
  | "bout-chart-generation"
  | "court-booking"
  | "llm-agent-harness";

export interface Project {
  slug: ProjectSlug;
  title: string;
  summary: string;
  tags: readonly string[];
  demo?: string;
  sections?: readonly { title: string; body: string }[];
}

// Claims come from docs/SPEC.md. Only verified sections become public copy.
export const projects: readonly Project[] = [
  {
    slug: "tournament-registration",
    title: "Sports Tournament Registration System",
    summary:
      "Athlete registration for local clubs and coaches, with reusable player profiles and automatic elimination bout charts.",
    tags: ["Registration", "Service separation", "Automation"],
    demo: "https://otms-registration-spike.zhuyau0221.workers.dev/",
    sections: [
      {
        title: "Register athletes across tournaments",
        body: "Local clubs and coaches need to register athletes for tournaments. The system supports this workflow with player profiles that can be reused across tournaments, alongside automatic generation of elimination bout charts.",
      },
      {
        title: "Separate the responsibilities",
        body: "Registration, roster storage and bout-chart generation are separate services. Registration handles tournament entries, roster storage keeps player profiles, and bout-chart generation produces the elimination charts.",
      },
    ],
  },
  {
    slug: "bout-chart-generation",
    title: "Bout Chart Generation System",
    summary:
      "Constraint-based bout scheduling across rings, categories, rest requirements and limited equipment, with live progress tracking.",
    tags: ["Scheduling", "Constraints", "Live progress"],
    demo: "https://otms-bout-chart-spike.zhuyau0221.workers.dev/",
  },
  {
    slug: "court-booking",
    title: "Court Booking System",
    summary:
      "A booking demo with live availability, server-side pricing and transaction-based concurrency control to prevent double bookings.",
    tags: ["Go", "Transactions", "Concurrency"],
    demo: "https://courtflow-demo.vercel.app/",
  },
  {
    slug: "llm-agent-harness",
    title: "LLM Agent Harness",
    summary:
      "A personal project connecting conversation state, multi-step execution and tool calling to application operations.",
    tags: ["Tool calling", "State management", "Execution loops"],
  },
];

export function projectPath(project: Project) {
  return `/projects/${project.slug}/`;
}
