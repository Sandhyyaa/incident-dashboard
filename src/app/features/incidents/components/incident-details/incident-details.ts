import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { INCIDENT_STATUSES, SEVERITY_TONE, STATUS_TONE } from '../../../../core/constants/incident-ui.config';
import { Incident, IncidentStatus } from '../../../../core/models/incident.model';
import { Badge } from '../../../../shared/ui/badge/badge';

@Component({
  selector: 'app-incident-details',
  standalone: true,
  imports: [CommonModule, Badge, FormsModule],
  templateUrl: './incident-details.html',
  styleUrls: ['./incident-details.scss']
})
export class IncidentDetails {
  @Input({ required: true }) incident!: Incident | null;

  @Output() statusChanged = new EventEmitter<IncidentStatus>();

  readonly statuses = INCIDENT_STATUSES;
  readonly severityTone = SEVERITY_TONE;
  readonly statusTone = STATUS_TONE;

  onStatusChange(value: string): void {
    this.statusChanged.emit(value as IncidentStatus);
  }
}
