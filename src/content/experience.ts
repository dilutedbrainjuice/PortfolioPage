interface Experience {
  company: string;
  role: string;
  location: string;
  dates: string;
  highlights: readonly string[];
}

// Resume-level facts approved in docs/SPEC.md; no internal implementation details.
export const experience: readonly Experience[] = [
  {
    company: "Ant International",
    role: "Java Backend Engineer",
    location: "Kuala Lumpur",
    dates: "Sep 2025 – Sep 2026",
    highlights: [
      "Worked on fintech payments and accounting across distributed Java microservices, including sharding and asynchronous messaging.",
      "Implemented multi-phase order cancellation and idempotent API contracts, with cross-team integration.",
      "Built scheduled file generation and SFTP uploads with retry and monitoring.",
    ],
  },
  {
    company: "Huawei",
    role: "Site Reliability Engineer",
    location: "Kuala Lumpur",
    dates: "Sep 2024 – Sep 2025",
    highlights: [
      "Supported cloud operations and diagnosed incidents across OSI layers.",
      "Provisioned compute, storage, networking and IAM with Terraform and CI/CD.",
      "Worked with Prometheus/Grafana monitoring, Kubernetes autoscaling, resource optimization and chaos engineering.",
    ],
  },
];
