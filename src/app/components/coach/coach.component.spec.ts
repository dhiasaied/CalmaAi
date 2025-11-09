import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { CoachComponent } from './coach.component';
import { AIService } from '../../services/ai.service';
import { AppState } from '../../store/app.state';
import { EmotionType } from '../../models/emotion.model';

describe('CoachComponent', () => {
  let component: CoachComponent;
  let fixture: ComponentFixture<CoachComponent>;
  let mockStore: jasmine.SpyObj<Store<AppState>>;
  let mockAIService: jasmine.SpyObj<AIService>;

  beforeEach(async () => {
    mockStore = jasmine.createSpyObj('Store', ['select', 'dispatch']);
    mockAIService = jasmine.createSpyObj('AIService', ['analyzeEmotion', 'generateAdvice', 'generateAffirmations']);

    mockStore.select.and.returnValue(of([]));
    mockAIService.analyzeEmotion.and.returnValue(of({
      primaryEmotion: EmotionType.NEUTRAL,
      emotions: [],
      sentiment: 'neutral',
      score: 0,
      keywords: []
    }));
    mockAIService.generateAdvice.and.returnValue(['Conseil 1', 'Conseil 2']);
    mockAIService.generateAffirmations.and.returnValue(['Affirmation 1']);

    await TestBed.configureTestingModule({
      declarations: [CoachComponent],
      imports: [FormsModule],
      providers: [
        { provide: Store, useValue: mockStore },
        { provide: AIService, useValue: mockAIService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CoachComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with welcome message', () => {
    expect(component.messages.length).toBeGreaterThan(0);
    expect(component.messages[0].type).toBe('encouragement');
  });

  it('should load affirmation on init', () => {
    expect(mockAIService.generateAffirmations).toHaveBeenCalled();
  });

  it('should send message when userMessage is not empty', () => {
    component.userMessage = 'Test message';
    component.sendMessage();
    
    expect(mockAIService.analyzeEmotion).toHaveBeenCalledWith('Test message');
    expect(component.userMessage).toBe('');
  });

  it('should not send message when userMessage is empty', () => {
    component.userMessage = '';
    const initialMessagesCount = component.messages.length;
    component.sendMessage();
    
    expect(component.messages.length).toBe(initialMessagesCount);
  });

  it('should return correct category icon', () => {
    expect(component.getCategoryIcon('meditation')).toBeTruthy();
    expect(component.getCategoryIcon('breathing')).toBeTruthy();
    expect(component.getCategoryIcon('exercise')).toBeTruthy();
    expect(component.getCategoryIcon('creative')).toBeTruthy();
    expect(component.getCategoryIcon('unknown')).toBeTruthy();
  });

  it('should return correct difficulty color', () => {
    expect(component.getDifficultyColor('easy')).toContain('green');
    expect(component.getDifficultyColor('medium')).toContain('yellow');
    expect(component.getDifficultyColor('hard')).toContain('red');
  });
});

