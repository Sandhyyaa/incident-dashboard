import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import(
        './features/incidents/incidents.routes'
      ).then(
        m => m.INCIDENT_ROUTES
      )
  }
];