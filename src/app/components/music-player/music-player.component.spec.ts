import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { MusicPlayerComponent } from './music-player.component';
import { MusicService } from '../../services/music.service';
import { AppState } from '../../store/app.state';
import { MusicTrack } from '../../models/music.model';
import { EmotionType } from '../../models/emotion.model';

describe('MusicPlayerComponent', () => {
  let component: MusicPlayerComponent;
  let fixture: ComponentFixture<MusicPlayerComponent>;
  let mockStore: jasmine.SpyObj<Store<AppState>>;
  let mockMusicService: jasmine.SpyObj<MusicService>;

  const mockTrack: MusicTrack = {
    id: '1',
    title: 'Test Track',
    artist: 'Test Artist',
    url: 'test-url',
    duration: 180,
    emotionType: EmotionType.CALM
  };

  beforeEach(async () => {
    mockStore = jasmine.createSpyObj('Store', ['select', 'dispatch']);
    mockMusicService = jasmine.createSpyObj('MusicService', [
      'togglePlayPause',
      'stop',
      'setVolume',
      'playMusicForEmotion',
      'getPlaylistForEmotion'
    ]);

    mockStore.select.and.returnValues(
      of(mockTrack),
      of(false),
      of(50)
    );

    mockMusicService.getPlaylistForEmotion.and.returnValue({
      id: '1',
      name: 'Test Playlist',
      emotionType: EmotionType.CALM,
      tracks: [mockTrack]
    });

    await TestBed.configureTestingModule({
      declarations: [MusicPlayerComponent],
      providers: [
        { provide: Store, useValue: mockStore },
        { provide: MusicService, useValue: mockMusicService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MusicPlayerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should subscribe to store observables on init', () => {
    expect(component.currentTrack).toBe(mockTrack);
    expect(component.isPlaying).toBe(false);
    expect(component.volume).toBe(50);
  });

  it('should toggle play pause', () => {
    component.togglePlayPause();
    expect(mockMusicService.togglePlayPause).toHaveBeenCalled();
  });

  it('should stop music', () => {
    component.stop();
    expect(mockMusicService.stop).toHaveBeenCalled();
    expect(mockStore.dispatch).toHaveBeenCalled();
  });

  it('should set volume', () => {
    component.setVolume(75);
    expect(mockMusicService.setVolume).toHaveBeenCalledWith(75);
    expect(mockStore.dispatch).toHaveBeenCalled();
  });

  it('should play music for emotion', () => {
    component.playMusicForEmotion(EmotionType.CALM);
    expect(mockMusicService.playMusicForEmotion).toHaveBeenCalledWith(EmotionType.CALM);
    expect(mockStore.dispatch).toHaveBeenCalled();
  });

  it('should unsubscribe on destroy', () => {
    const unsubscribeSpy = spyOn(component['subscriptions'][0], 'unsubscribe');
    component.ngOnDestroy();
    expect(unsubscribeSpy).toHaveBeenCalled();
  });
});

