import { computed, Injectable, signal } from '@angular/core';

import { IncidentApiService } from '../../../core/api/incident-api.service';
import {
  Incident,
  IncidentSeverity,
  IncidentStatus
} from '../../../core/models/incident.model';

export interface IncidentFilters {
  search: string;
  status: IncidentStatus | '';
  severity: IncidentSeverity | '';
  service: string;
}

const DEFAULT_FILTERS: IncidentFilters = {
  search: '',
  status: '',
  severity: '',
  service: ''
};

@Injectable()
export class IncidentStore {
  constructor(private readonly api: IncidentApiService) {}

  readonly incidents = signal<Incident[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly selectedIncidentId = signal<string | null>(null);
  readonly filters = signal<IncidentFilters>({ ...DEFAULT_FILTERS });

  readonly selectedIncident = computed(() => {
    const selectedId = this.selectedIncidentId();
    return this.incidents().find((incident) => incident.id === selectedId) ?? null;
  });

  readonly services = computed(() => {
    return Array.from(new Set(this.incidents().map((incident) => incident.service))).sort();
  });

  readonly openCount = computed(() => {
    return this.incidents().filter((incident) => incident.status === 'OPEN').length;
  });

  readonly criticalCount = computed(() => {
    return this.incidents().filter((incident) => incident.severity === 'CRITICAL').length;
  });

  readonly filteredIncidents = computed(() => {
    const filters = this.filters();
    const searchText = filters.search.trim().toLowerCase();

    return this.incidents().filter((incident) => {
      const matchesSearch =
        !searchText ||
        incident.title.toLowerCase().includes(searchText) ||
        incident.id.toLowerCase().includes(searchText) ||
        incident.service.toLowerCase().includes(searchText);

      const matchesStatus = !filters.status || incident.status === filters.status;
      const matchesSeverity = !filters.severity || incident.severity === filters.severity;
      const matchesService = !filters.service || incident.service === filters.service;

      return matchesSearch && matchesStatus && matchesSeverity && matchesService;
    });
  });

  loadIncidents(): void {
    this.loading.set(true);
    this.error.set(null);

    this.api.getIncidents().subscribe({
      next: (incidents) => {
        this.incidents.set(incidents);
        this.selectedIncidentId.set(incidents[0]?.id ?? null);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Unable to load incidents. Please try again.');
        this.loading.set(false);
      }
    });
  }

  selectIncident(incidentId: string): void {
    this.selectedIncidentId.set(incidentId);
  }

  updateFilters(filters: IncidentFilters): void {
    this.filters.set({
      search: filters.search ?? '',
      status: filters.status ?? '',
      severity: filters.severity ?? '',
      service: filters.service ?? ''
    });
  }

  clearFilters(): void {
    this.filters.set({ ...DEFAULT_FILTERS });
  }

  updateStatus(id: string, status: IncidentStatus): void {
    this.incidents.update((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              status,
              updatedAt: 'Updated locally'
            }
          : item
      )
    );
  }
}
