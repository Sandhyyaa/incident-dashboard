import { Incident } from '../models/incident.model';

export const MOCK_INCIDENTS: Incident[] = [
  {
    id: 'INC-1001',
    title: 'Payment gateway timeout during checkout',
    description:
      'Customers are seeing intermittent timeout errors while completing card payments. Initial checks indicate increased latency from the payment provider integration.',
    status: 'OPEN',
    severity: 'CRITICAL',
    service: 'Payments',
    environment: 'Production',
    region: 'ap-south-1',
    impactedUsers: 12450,
    createdAt: '2026-05-30 09:12 AM',
    updatedAt: '2026-05-30 09:42 AM',
    duration: '30m',
    owner: 'Payments Platform',
    timeline: [
      {
        time: '09:12 AM',
        title: 'Incident created',
        description: 'Spike in checkout timeout errors detected by monitoring.'
      },
      {
        time: '09:20 AM',
        title: 'Provider latency confirmed',
        description: 'Payment provider API p95 latency increased above normal threshold.'
      },
      {
        time: '09:38 AM',
        title: 'Mitigation started',
        description: 'Fallback retry strategy enabled for impacted payment requests.'
      }
    ]
  },
  {
    id: 'INC-1002',
    title: 'Email delivery delay for transactional messages',
    description:
      'Password reset and order confirmation emails are delayed for a subset of users. Email queue depth is higher than expected.',
    status: 'INVESTIGATING',
    severity: 'MEDIUM',
    service: 'Notifications',
    environment: 'Production',
    region: 'us-east-1',
    impactedUsers: 3200,
    createdAt: '2026-05-30 08:50 AM',
    updatedAt: '2026-05-30 09:25 AM',
    duration: '35m',
    owner: 'Messaging Team',
    timeline: [
      {
        time: '08:50 AM',
        title: 'Queue alert triggered',
        description: 'Transactional email queue crossed warning threshold.'
      },
      {
        time: '09:05 AM',
        title: 'Investigation started',
        description: 'Worker throughput and provider response times are being reviewed.'
      }
    ]
  },
  {
    id: 'INC-1003',
    title: 'Search API latency degradation',
    description:
      'Search results are loading slower than expected. No complete outage observed, but response times are above normal user experience limits.',
    status: 'RESOLVED',
    severity: 'HIGH',
    service: 'Search',
    environment: 'Production',
    region: 'eu-west-1',
    impactedUsers: 8700,
    createdAt: '2026-05-29 04:10 PM',
    updatedAt: '2026-05-29 05:05 PM',
    duration: '55m',
    owner: 'Search Platform',
    timeline: [
      {
        time: '04:10 PM',
        title: 'Latency alert received',
        description: 'p95 search latency crossed critical threshold.'
      },
      {
        time: '04:35 PM',
        title: 'Cache issue identified',
        description: 'One cache node was unhealthy and causing repeated misses.'
      },
      {
        time: '05:05 PM',
        title: 'Resolved',
        description: 'Cache node replaced and latency returned to baseline.'
      }
    ]
  },
  {
    id: 'INC-1004',
    title: 'Identity service login failures',
    description:
      'A small percentage of users are unable to log in due to token validation failures after a configuration rollout.',
    status: 'OPEN',
    severity: 'HIGH',
    service: 'Identity',
    environment: 'Production',
    region: 'ap-south-1',
    impactedUsers: 5400,
    createdAt: '2026-05-30 10:05 AM',
    updatedAt: '2026-05-30 10:18 AM',
    duration: '13m',
    owner: 'Identity Team',
    timeline: [
      {
        time: '10:05 AM',
        title: 'Login failure alert',
        description: 'Authentication failure rate increased after config rollout.'
      },
      {
        time: '10:15 AM',
        title: 'Rollback planned',
        description: 'Team preparing rollback for token validation config.'
      }
    ]
  },
  {
    id: 'INC-1005',
    title: 'Order status sync delay',
    description:
      'Order status updates from fulfillment are delayed. Customers may see stale order status for a short period.',
    status: 'INVESTIGATING',
    severity: 'LOW',
    service: 'Orders',
    environment: 'Production',
    region: 'us-west-2',
    impactedUsers: 950,
    createdAt: '2026-05-30 07:35 AM',
    updatedAt: '2026-05-30 08:00 AM',
    duration: '25m',
    owner: 'Order Management',
    timeline: [
      {
        time: '07:35 AM',
        title: 'Sync delay detected',
        description: 'Fulfillment event consumer lag increased.'
      },
      {
        time: '07:58 AM',
        title: 'Consumer scaling started',
        description: 'Additional consumers added to drain event backlog.'
      }
    ]
  },
  {
    id: 'INC-1006',
    title: 'Billing invoice generation failed for batch jobs',
    description:
      'Scheduled invoice generation failed for a nightly billing batch. User-facing billing pages remain available.',
    status: 'RESOLVED',
    severity: 'MEDIUM',
    service: 'Billing',
    environment: 'Production',
    region: 'us-east-1',
    impactedUsers: 1800,
    createdAt: '2026-05-29 11:20 PM',
    updatedAt: '2026-05-30 12:10 AM',
    duration: '50m',
    owner: 'Billing Team',
    timeline: [
      {
        time: '11:20 PM',
        title: 'Batch failure detected',
        description: 'Invoice generation job failed due to malformed input file.'
      },
      {
        time: '11:48 PM',
        title: 'Data corrected',
        description: 'Invalid records isolated and billing job restarted.'
      },
      {
        time: '12:10 AM',
        title: 'Resolved',
        description: 'Invoices generated successfully after re-run.'
      }
    ]
  },
  {
    id: 'INC-1007',
    title: 'Checkout promotions not applying',
    description:
      'Promotion codes are intermittently not applied during checkout due to stale promotion cache entries.',
    status: 'OPEN',
    severity: 'MEDIUM',
    service: 'Checkout',
    environment: 'Production',
    region: 'ap-south-1',
    impactedUsers: 2100,
    createdAt: '2026-05-30 10:32 AM',
    updatedAt: '2026-05-30 10:44 AM',
    duration: '12m',
    owner: 'Checkout Team',
    timeline: [
      {
        time: '10:32 AM',
        title: 'Customer reports received',
        description: 'Support reports multiple promotion application failures.'
      },
      {
        time: '10:42 AM',
        title: 'Cache invalidation started',
        description: 'Promotion cache invalidation is being monitored.'
      }
    ]
  }
];
