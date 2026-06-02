import { Component, OnInit } from '@angular/core';

import { IncidentStore } from '../../store/incident.store';
import { IncidentDetails } from '../../components/incident-details/incident-details';
import { IncidentFilters } from '../../components/incident-filters/incident-filters';
import { IncidentList } from '../../components/incident-list/incident-list';
import { EmptyState } from '../../../../shared/ui/empty-state/empty-state';
import { SkeletonLoader } from '../../../../shared/ui/skeleton-loader/skeleton-loader';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    IncidentFilters,
    IncidentList,
    IncidentDetails,
    EmptyState,
    SkeletonLoader
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class Dashboard implements OnInit {
  constructor(public readonly store: IncidentStore) {}

  ngOnInit(): void {
    this.store.loadIncidents();
  }
}
