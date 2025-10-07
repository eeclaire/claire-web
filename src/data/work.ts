import type { Company, Project } from "../types.tsx";

export const companies = {
  "SnoFox": { name: "SnoFox", url: "https://www.snofox.com" },
  "FutureProof": { name: "FutureProof", url: "https://www.futureprooftech.io/" },
  "Orchard": { name: "Orchard", url: "https://www.orchard.com" },
  "Chartbeat": { name: "Chartbeat", url: "https://chartbeat.com/" },
} as const satisfies Company


export const work: Project[] = [
  // SnoFox
  {
    description: "Designed user management system with RBAC and SSO integration, enhancing provisioning efficiency and enforcing precise access controls to dashboards and APIs",
    tags: ["SSO", "RBAC"],
    job: companies.SnoFox
  }, {
    description: "Automated customer dashboard creation and deployment, enabling instant performance insights for each facility",
    tags: ["Grafana", "Docker"],
    job: companies.SnoFox
  }, {
    description: "Expanded thermodynamics analysis from one to 13 sites by transitioning from manual processes to running ~6000 real-time simulations/day on AWS Lambdas",
    tags: ["AWS", "Python"],
    job: companies.SnoFox
  },
  // FutureProof
  {
    description: "Implemented a microservice architecture to support quoting and underwriting. Established PostgreSQL data schema and Python application logic to fetch additional data about a property, run projected loss analyses, and vet it against insurance appetite for risk.",
    tags: ["Python", "Docker", "PostgreSQL"],
    job: companies.FutureProof
  }, {
    description: "Set up and developed the application's cloud infrastructure in AWS.",
    tags: ["AWS"],
    job: companies.FutureProof
  },
  // Orchard
  {
    description: "Contributed to the development of the customer dashboard built in Angular, including a automation to generate DocuSign contracts using Kafka and Python to enable customers to review and sign within the dashboard",
    tags: ["Angular", "DocuSign", "Python", "Kafka"],
    job: companies.Orchard
  },  {
    description: "Formed the Customer Dashboard team. Onboarded a total of 4 engineers to the code and product. Mentored team members to refine their technical and project management skills.",
    tags: ["Leadership"],
    job: companies.Orchard
  },  {
    description: "Coordinated across engineering teams to rearchitect the core SQL data schema across the codebase in order to launch a new service offering for the company.",
    tags: ["Collaboration", "PostgreSQL", "Python"],
    job: companies.Orchard
  }, {
    description: "Drove the migration of home listings data from PostgreSQL database to ElasticSearch.",
    tags: ["PostgreSQL", "ElasticSearch", "AWS"],
    job: companies.Orchard
  },
  // Chartbeat
  {
    description: "Implemented product features to improve user experience, leading to an increase in Net Promoter Score (NPS) from 19 to 45.",
    tags: ["Python", "C", "Clojure", "AWS"],
    job: companies.Chartbeat
  }, {
    description: "Upgraded the historical data dashboard API to its next major version which included consistent time handling and support for aggregated multisite view for media networks.",
    tags: ["Python", "REST API", "PostgreSQL"],
    job: companies.Chartbeat
  }

] as const