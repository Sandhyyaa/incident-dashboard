import { Routes } from '@angular/router';

import { Dashboard }
from './pages/dashboard/dashboard';

import { IncidentStore }
from './store/incident.store';

export const INCIDENT_ROUTES: Routes = [
  {
    path: '',
    component: Dashboard,

    providers: [
      IncidentStore
    ]
  }
];