import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'search',
    pathMatch: 'full'
  },
  {
    path: 'search',
    loadComponent: () =>
      import('./pages/search/search.page').then(m => m.SearchPage)
  },
  {
    path: 'results',
    loadComponent: () =>
      import('./pages/results/results.page').then(m => m.ResultsPage)
  },
  {
    path: 'booking',
    loadComponent: () =>
      import('./pages/booking/booking.page').then(m => m.BookingPage)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { bindToComponentInputs: true })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
