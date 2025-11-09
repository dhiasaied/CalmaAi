import { Component, OnInit, OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, Subscription } from 'rxjs';
import { AppState } from '../../store/app.state';
import { MusicTrack } from '../../models/music.model';
import { EmotionType } from '../../models/emotion.model';
import { MusicService } from '../../services/music.service';
import * as MusicActions from '../../store/music/music.actions';
import { selectCurrentTrack, selectIsPlaying, selectVolume } from '../../store/music/music.selectors';

@Component({
  selector: 'app-music-player',
  templateUrl: './music-player.component.html',
  styleUrl: './music-player.component.scss'
})
export class MusicPlayerComponent implements OnInit, OnDestroy {
  currentTrack$: Observable<MusicTrack | null>;
  isPlaying$: Observable<boolean>;
  volume$: Observable<number>;
  
  currentTrack: MusicTrack | null = null;
  isPlaying: boolean = false;
  volume: number = 50;
  
  private subscriptions: Subscription[] = [];

  constructor(
    private store: Store<AppState>,
    private musicService: MusicService
  ) {
    this.currentTrack$ = this.store.select(selectCurrentTrack);
    this.isPlaying$ = this.store.select(selectIsPlaying);
    this.volume$ = this.store.select(selectVolume);
  }

  ngOnInit(): void {
    this.subscriptions.push(
      this.currentTrack$.subscribe(track => {
        this.currentTrack = track;
      })
    );

    this.subscriptions.push(
      this.isPlaying$.subscribe(playing => {
        this.isPlaying = playing;
      })
    );

    this.subscriptions.push(
      this.volume$.subscribe(vol => {
        this.volume = vol;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  togglePlayPause(): void {
    this.musicService.togglePlayPause();
  }

  stop(): void {
    this.musicService.stop();
    this.store.dispatch(MusicActions.stopTrack());
  }

  setVolume(volume: number): void {
    this.musicService.setVolume(volume);
    this.store.dispatch(MusicActions.setVolume({ volume }));
  }

  playMusicForEmotion(emotionType: EmotionType): void {
    this.musicService.playMusicForEmotion(emotionType);
    const playlist = this.musicService.getPlaylistForEmotion(emotionType);
    if (playlist && playlist.tracks.length > 0) {
      this.store.dispatch(MusicActions.playTrack({ track: playlist.tracks[0] }));
    }
  }
}
