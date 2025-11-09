import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { DashboardComponent } from './dashboard.component';
import { AppState } from '../../store/app.state';
import { JournalStats } from '../../models/journal.model';
import { EmotionType } from '../../models/emotion.model';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let mockStore: jasmine.SpyObj<Store<AppState>>;

  const mockStats: JournalStats = {
    totalEntries: 10,
    entriesThisWeek: 5,
    entriesThisMonth: 8,
    averageMood: 50,
    streak: 3,
    mostCommonEmotion: EmotionType.JOY
  };

  const mockEntries = [
    {
      id: '1',
      date: new Date(),
      content: 'Test entry',
      tags: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      emotionAnalysis: {
        primaryEmotion: EmotionType.JOY,
        emotions: [],
        sentiment: 'positive',
        score: 75,
        keywords: []
      }
    }
  ];

  beforeEach(async () => {
    mockStore = jasmine.createSpyObj('Store', ['select', 'dispatch']);
    mockStore.select.and.returnValue(of(mockStats));
    mockStore.select.and.returnValues(
      of(mockStats),
      of(mockEntries)
    );

    await TestBed.configureTestingModule({
      declarations: [DashboardComponent],
      providers: [
        { provide: Store, useValue: mockStore }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load journal entries and stats on init', () => {
    expect(mockStore.dispatch).toHaveBeenCalled();
  });

  it('should return correct mood icon for positive score', () => {
    const icon = component.getMoodIcon(75);
    expect(icon).toBe('happy');
  });

  it('should return correct mood icon for negative score', () => {
    const icon = component.getMoodIcon(-75);
    expect(icon).toBe('very-sad');
  });

  it('should return correct streak icon for high streak', () => {
    const icon = component.getStreakIcon(10);
    expect(icon).toBe('fire');
  });

  it('should return correct streak icon for low streak', () => {
    const icon = component.getStreakIcon(2);
    expect(icon).toBe('muscle');
  });

  it('should update charts when entries change', () => {
    component.updateCharts(mockEntries);
    expect(component.lineChartData.labels).toBeDefined();
    expect(component.pieChartData.labels).toBeDefined();
  });

  it('should return correct emotion label', () => {
    const label = component.getEmotionLabel(EmotionType.JOY);
    expect(label).toBe('Joie');
  });

  it('should return emotion string if label not found', () => {
    const label = component.getEmotionLabel('unknown');
    expect(label).toBe('unknown');
  });
});

