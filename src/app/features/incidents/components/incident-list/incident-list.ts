import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SEVERITY_TONE, STATUS_TONE } from '../../../../core/constants/incident-ui.config';
import { Incident } from '../../../../core/models/incident.model';
import { Badge } from '../../../../shared/ui/badge/badge';

@Component({
  selector: 'app-incident-list',
  standalone: true,
  imports: [CommonModule, Badge],
  templateUrl: './incident-list.html',
  styleUrls: ['./incident-list.scss']
})
export class IncidentList {
  @Input() incidents: Incident[] = [];
  @Input() selectedIncidentId: string | null = null;

  @Output() selected = new EventEmitter<string>();

  readonly severityTone = SEVERITY_TONE;
  readonly statusTone = STATUS_TONE;
}
