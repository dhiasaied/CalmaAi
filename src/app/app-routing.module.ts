import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JournalComponent } from './components/journal/journal.component';
import { CoachComponent } from './components/coach/coach.component';
import { ChatSearchComponent } from './components/chat-search/chat-search.component';
import { LibraryComponent } from './components/library/library.component';
import { PricingComponent } from './components/pricing/pricing.component';

const routes: Routes = [
  { path: '', redirectTo: '/journal', pathMatch: 'full' },
  { path: 'journal', component: JournalComponent },
  { path: 'coach', component: CoachComponent },
  { path: 'chat-search', component: ChatSearchComponent },
  { path: 'library', component: LibraryComponent },
  { path: 'pricing', component: PricingComponent },
  { path: '**', redirectTo: '/journal' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
