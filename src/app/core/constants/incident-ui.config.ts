import { IncidentSeverity, IncidentStatus } from '../models/incident.model';

export type BadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export const SEVERITY_TONE: Record<IncidentSeverity, BadgeTone> = {
  LOW: 'info',
  MEDIUM: 'warning',
  HIGH: 'warning',
  CRITICAL: 'danger'
};

export const STATUS_TONE: Record<IncidentStatus, BadgeTone> = {
  OPEN: 'danger',
  INVESTIGATING: 'warning',
  RESOLVED: 'success'
};

export const INCIDENT_STATUSES: IncidentStatus[] = [
  'OPEN',
  'INVESTIGATING',
  'RESOLVED'
];

export const INCIDENT_SEVERITIES: IncidentSeverity[] = [
  'LOW',
  'MEDIUM',
  'HIGH',
  'CRITICAL'
];
