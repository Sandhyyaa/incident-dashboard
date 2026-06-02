import { Component, DestroyRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { INCIDENT_SEVERITIES, INCIDENT_STATUSES } from '../../../../core/constants/incident-ui.config';
import { IncidentFilters as IncidentFilterState } from '../../store/incident.store';

@Component({
  selector: 'app-incident-filters',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './incident-filters.html',
  styleUrls: ['./incident-filters.scss']
})
export class IncidentFilters implements OnInit, OnChanges {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly destroyRef = inject(DestroyRef);

  @Input({ required: true }) filters!: IncidentFilterState;
  @Input() services: string[] = [];

  @Output() filterChanged = new EventEmitter<IncidentFilterState>();
  @Output() clearFilters = new EventEmitter<void>();

  readonly statuses = INCIDENT_STATUSES;
  readonly severities = INCIDENT_SEVERITIES;

  readonly filterForm = this.fb.group({
    search: [''],
    status: ['' as IncidentFilterState['status']],
    severity: ['' as IncidentFilterState['severity']],
    service: ['']
  });

  ngOnInit(): void {
    this.filterForm.valueChanges
      .pipe(
        debounceTime(250),
        distinctUntilChanged((previous, current) => JSON.stringify(previous) === JSON.stringify(current)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((value) => {
        this.filterChanged.emit({
          search: value.search ?? '',
          status: value.status ?? '',
          severity: value.severity ?? '',
          service: value.service ?? ''
        });
      });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['filters'] && this.filters) {
      this.filterForm.patchValue(this.filters, { emitEvent: false });
    }
  }
}
