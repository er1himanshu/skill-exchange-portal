import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CatalogComponent } from './pages/catalog/catalog.component';
import { RequestFormComponent } from './pages/request-form/request-form.component';
import { RequestSummaryComponent } from './pages/request-summary/request-summary.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'catalog', component: CatalogComponent },
  { path: 'request', component: RequestFormComponent },
  { path: 'summary', component: RequestSummaryComponent },
  { path: '**', redirectTo: '' }
];
