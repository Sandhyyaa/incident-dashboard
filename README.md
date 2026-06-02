# Incident Dashboard

## Approach

I approached this assignment like a small production feature rather than a static UI exercise. My first goal was to keep the incident domain easy to understand and easy to extend.

The app is structured around a lazy-loaded Incident feature. The dashboard page acts as the container, while the list, filters, details panel, badge, empty state, and skeleton loader are presentational components. I kept API access behind a mocked service so the UI does not depend on where the data comes from.

For state, I used a small Signal-based feature store. The store owns loading, error, filters, selected incident, derived service options, and filtered results. I chose this over NgRx because all state belongs to one feature and the assignment scope does not justify global store boilerplate. If the app later grows across multiple domains, this structure can still evolve into NgRx or another state pattern without rewriting the UI.

## Component and State Design

- `Dashboard` coordinates the feature and connects child components to the store.
- `IncidentStore` centralizes feature state and derived data.
- `IncidentFilters` uses a reactive form so search, status, severity, and service are managed as one filter state.
- `IncidentList` is only responsible for rendering incident cards and emitting selection.
- `IncidentDetails` is only responsible for displaying the selected incident and emitting local status changes.
- `Badge`, `EmptyState`, and `SkeletonLoader` are reusable UI primitives.

This keeps business logic out of templates and avoids spreading state updates across multiple components.

## Tradeoffs

I intentionally avoided a full state library because this is a small, focused feature. Signals give enough structure for predictable local state without adding unnecessary ceremony.

I also kept styling custom and lightweight instead of introducing a component library. For a take-home exercise, that makes the component boundaries and state decisions easier to review. In a real team codebase, I would align the UI with the existing design system.

The mocked API includes delay so loading behavior can be evaluated. The status update is local by requirement, but the store method is intentionally placed where an optimistic API update could be added later.

## Accessibility and UX Thinking

The list items are buttons instead of clickable divs, so they are keyboard-accessible by default. Filters use labels and accessible names. Loading, empty, and error states are explicit, and the error state provides a retry action.

The details panel includes operational context such as environment, region, impacted users, owner, and timeline because incident management workflows usually require more than just a title and description.

## What I Would Improve Next

- Sync filters with URL query params for shareable dashboard views.
- Persist the last-used filters in local storage.
- Add server-side filtering and pagination for larger datasets.
- Add optimistic status updates with rollback if the backend request fails.
- Add live updates through WebSocket or server-sent events.
- Add audit history for every status transition.
- Add role-based permissions for status changes.
- Add virtual scrolling if the incident list becomes large.
- Improve focus management when selecting incidents and updating status.

## Testing Strategy

### Unit Tests

I would start with the store because most business behavior lives there:

- search by ID, title, and service
- status, severity, and service filters
- selected incident behavior
- status update behavior
- derived service options

### Component Tests

I would test the presentational components independently:

- filters emit a complete filter state
- list emits the selected incident ID
- selected card is highlighted
- details panel displays metadata and timeline
- status dropdown emits the selected status
- empty and error states render correctly

### Integration / E2E Tests

Using Playwright or Cypress, I would cover the main user flows:

- load dashboard and see incidents
- search by incident ID or title
- filter by status, severity, and service
- select an incident and view details
- update status locally
- search with no results and verify the empty state
