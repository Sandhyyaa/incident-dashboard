import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  templateUrl: './empty-state.html',
  styleUrls: ['./empty-state.scss']
})
export class EmptyState {
  @Input() title = 'No results found';
  @Input() description = 'Try changing your filters or search text.';
  @Input() actionLabel = '';

  @Output() action = new EventEmitter<void>();
}
