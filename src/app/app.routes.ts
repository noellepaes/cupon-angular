import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { CuponsComponent } from './pages/cupons.component';
import { LinksComponent } from './pages/links.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'cupons', component: CuponsComponent },
  { path: 'links', component: LinksComponent },
  { path: '**', redirectTo: '' }
];
