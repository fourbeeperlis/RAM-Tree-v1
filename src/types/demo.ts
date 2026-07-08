export type VerificationStatus = "verified" | "pending" | "review";

export interface PersonRecord {
  id: string;
  fullName: string;
  arabicName?: string;
  branchId: string;
  state: string;
  generation: number;
  birthYear: number;
  verified: VerificationStatus;
  roleLabel?: string;
  summary: string;
  biography: string;
  avatar: string;
  parentIds: string[];
  spouseIds: string[];
  childIds: string[];
  siblingIds: string[];
  documentCount: number;
}

export interface BranchRecord {
  id: string;
  name: string;
  founder: string;
  origin: string;
  states: string[];
  population: number;
  generations: number;
  verifiedRate: string;
  summary: string;
}

export interface TimelineEventRecord {
  id: string;
  year: number;
  title: string;
  category: string;
  location: string;
  description: string;
  historicalContext: string;
  relatedPersonIds: string[];
}

export interface DashboardMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: "up" | "steady";
  caption: string;
}

export interface ChartDatum {
  label: string;
  value: number;
  accent?: string;
}

export interface InsightRecord {
  id: string;
  title: string;
  summary: string;
}
