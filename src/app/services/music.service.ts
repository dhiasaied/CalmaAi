import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';
import { MusicTrack, Playlist } from '../models/music.model';
import { EmotionType } from '../models/emotion.model';

@Injectable({
  providedIn: 'root'
})
export class MusicService {
  private currentTrack$ = new BehaviorSubject<MusicTrack | null>(null);
  private isPlaying$ = new BehaviorSubject<boolean>(false);
  private volume$ = new BehaviorSubject<number>(50);
  private audioElement: HTMLAudioElement | null = null;
  private isBrowser: boolean;

  // Playlists par type d'émotion
  private playlists: Playlist[] = [
    {
      id: 'calm',
      name: 'Calme et Sérénité',
      emotionType: EmotionType.CALM,
      tracks: [
        {
          id: '1',
          title: 'Peaceful Mind',
          artist: 'Nature Sounds',
          url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
          duration: 180,
          emotionType: EmotionType.CALM,
          mood: 'calm'
        }
      ]
    },
    {
      id: 'joy',
      name: 'Joie et Bonheur',
      emotionType: EmotionType.JOY,
      tracks: [
        {
          id: '2',
          title: 'Uplifting Melody',
          artist: 'Positive Vibes',
          url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
          duration: 200,
          emotionType: EmotionType.JOY,
          mood: 'uplifting'
        }
      ]
    },
    {
      id: 'sadness',
      name: 'Réconfort',
      emotionType: EmotionType.SADNESS,
      tracks: [
        {
          id: '3',
          title: 'Gentle Comfort',
          artist: 'Healing Sounds',
          url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
          duration: 220,
          emotionType: EmotionType.SADNESS,
          mood: 'melancholic'
        }
      ]
    }
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.initializeAudio();
    }
  }

  /**
   * Initialise l'élément audio
   */
  private initializeAudio(): void {
    if (typeof Audio !== 'undefined') {
      this.audioElement = new Audio();
      this.audioElement.volume = this.volume$.value / 100;
      this.audioElement.addEventListener('ended', () => this.onTrackEnd());
    }
  }

  /**
   * Obtient une playlist pour un type d'émotion
   */
  getPlaylistForEmotion(emotionType: EmotionType): Playlist | null {
    return this.playlists.find(p => p.emotionType === emotionType) || this.playlists[0];
  }

  /**
   * Joue une musique basée sur l'émotion
   */
  playMusicForEmotion(emotionType: EmotionType): void {
    const playlist = this.getPlaylistForEmotion(emotionType);
    if (playlist && playlist.tracks.length > 0) {
      this.playTrack(playlist.tracks[0]);
    }
  }

  /**
   * Joue une piste
   */
  playTrack(track: MusicTrack): void {
    if (!this.isBrowser) {
      return;
    }
    if (!this.audioElement) {
      this.initializeAudio();
    }
    if (this.audioElement) {
      this.audioElement.src = track.url;
      this.audioElement.volume = this.volume$.value / 100;
      this.audioElement.play().then(() => {
        this.currentTrack$.next(track);
        this.isPlaying$.next(true);
      }).catch(error => {
        console.error('Error playing track:', error);
      });
    }
  }

  /**
   * Met en pause / reprend la lecture
   */
  togglePlayPause(): void {
    if (!this.isBrowser || !this.audioElement) {
      return;
    }
    if (this.isPlaying$.value) {
      this.audioElement.pause();
      this.isPlaying$.next(false);
    } else {
      this.audioElement.play().then(() => {
        this.isPlaying$.next(true);
      });
    }
  }

  /**
   * Arrête la lecture
   */
  stop(): void {
    if (!this.isBrowser || !this.audioElement) {
      return;
    }
    this.audioElement.pause();
    this.audioElement.currentTime = 0;
    this.isPlaying$.next(false);
  }

  /**
   * Définit le volume (0-100)
   */
  setVolume(volume: number): void {
    const clampedVolume = Math.max(0, Math.min(100, volume));
    this.volume$.next(clampedVolume);
    if (this.isBrowser && this.audioElement) {
      this.audioElement.volume = clampedVolume / 100;
    }
  }

  /**
   * Appelé quand une piste se termine
   */
  private onTrackEnd(): void {
    this.isPlaying$.next(false);
    // Optionnel: jouer la piste suivante
  }

  /**
   * Observables
   */
  getCurrentTrack(): Observable<MusicTrack | null> {
    return this.currentTrack$.asObservable();
  }

  getIsPlaying(): Observable<boolean> {
    return this.isPlaying$.asObservable();
  }

  getVolume(): Observable<number> {
    return this.volume$.asObservable();
  }

  /**
   * Obtient toutes les playlists
   */
  getPlaylists(): Playlist[] {
    return this.playlists;
  }
}

