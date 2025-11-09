import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { NgChartsModule } from 'ng2-charts';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavigationComponent } from './components/navigation/navigation.component';
import { JournalComponent } from './components/journal/journal.component';
import { CoachComponent } from './components/coach/coach.component';
import { MusicPlayerComponent } from './components/music-player/music-player.component';

import { reducers } from './store';
import { JournalEffects } from './store/journal/journal.effects';
import { ChatSearchComponent } from './components/chat-search/chat-search.component';
import { LibraryComponent } from './components/library/library.component';
import { PricingComponent } from './components/pricing/pricing.component';

@NgModule({
  declarations: [
    AppComponent,
    NavigationComponent,
    JournalComponent,
    CoachComponent,
    MusicPlayerComponent,
    ChatSearchComponent,
    LibraryComponent,
    PricingComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    NgChartsModule,
    StoreModule.forRoot(reducers),
    EffectsModule.forRoot([JournalEffects]),
    StoreDevtoolsModule.instrument({
      maxAge: 25,
      logOnly: false
    })
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
