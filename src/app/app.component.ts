import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from './store/app.state';
import * as JournalActions from './store/journal/journal.actions';
import * as UserActions from './store/user/user.actions';
import { StorageService } from './services/storage.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'CalmaAI';
  particles: number[] = [];

  constructor(
    private store: Store<AppState>,
    private storageService: StorageService
  ) {
    // Générer 50 particules pour l'animation
    this.particles = Array.from({ length: 50 }, (_, i) => i);
  }

  ngOnInit(): void {
    // Charger les données au démarrage
    this.store.dispatch(JournalActions.loadJournalEntries());
    this.store.dispatch(JournalActions.loadJournalStats());
    this.store.dispatch(UserActions.loadUser());

    // Charger les préférences utilisateur
    const preferences = this.storageService.getPreferences();
    this.store.dispatch(UserActions.updatePreferences({ preferences }));
  }
}
