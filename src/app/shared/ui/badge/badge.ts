import { Component, Input } from '@angular/core';
import { BadgeTone } from '../../../core/constants/incident-ui.config';

@Component({
  selector: 'app-badge',
  standalone: true,
  templateUrl: './badge.html',
  styleUrls: ['./badge.scss']
})
export class Badge {
  @Input({ required: true }) label = '';
  @Input() tone: BadgeTone = 'neutral';
}
