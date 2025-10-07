
export type Lang = "en" | "fr";

type Tag = "Angular" |"AWS" | "C" | "Clojure" | "Collaboration" | "Docker" | "DocuSign" | "ElasticSearch" | "Grafana" |
  "Kafka" | "Leadership" | "PostgreSQL" | "Python" | "REST API" | "RBAC" | "Snowflake" | "SSO" | "TimescaleDB";

export type CompanyName = "SnoFox" | "FutureProof" | "Orchard" | "Chartbeat";

interface CompanyInfo {
  name: CompanyName;
  url: string;
}

export type Company = Record<CompanyName, CompanyInfo>;

export interface Project {
  description: string;
  tags: Tag[];
  job?: CompanyInfo;
}

