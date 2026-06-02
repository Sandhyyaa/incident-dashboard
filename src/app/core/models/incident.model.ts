export type IncidentStatus = 'OPEN' | 'INVESTIGATING' | 'RESOLVED';

export type IncidentSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type IncidentEnvironment = 'Production' | 'Staging';

export interface IncidentTimelineItem {
  time: string;
  title: string;
  description: string;
}

export interface Incident {
  id: string;
  title: string;
  description: string;
  status: IncidentStatus;
  severity: IncidentSeverity;
  service: string;
  environment: IncidentEnvironment;
  region: string;
  impactedUsers: number;
  createdAt: string;
  updatedAt: string;
  duration: string;
  owner: string;
  timeline: IncidentTimelineItem[];
}
