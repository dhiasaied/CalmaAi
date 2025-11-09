import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { JournalComponent } from './journal.component';
import { AppState } from '../../store/app.state';
import { JournalEntry } from '../../models/journal.model';
import { EmotionType } from '../../models/emotion.model';

describe('JournalComponent', () => {
  let component: JournalComponent;
  let fixture: ComponentFixture<JournalComponent>;
  let mockStore: jasmine.SpyObj<Store<AppState>>;

  const mockEntry: JournalEntry = {
    id: '1',
    date: new Date(),
    content: 'Test entry',
    tags: [],
    createdAt: new Date(),
    updatedAt: new Date()
  };

  beforeEach(async () => {
    mockStore = jasmine.createSpyObj('Store', ['select', 'dispatch']);
    mockStore.select.and.returnValues(
      of([mockEntry]),
      of(null),
      of(false)
    );

    await TestBed.configureTestingModule({
      declarations: [JournalComponent],
      imports: [FormsModule],
      providers: [
        { provide: Store, useValue: mockStore }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(JournalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load journal entries on init', () => {
    expect(mockStore.dispatch).toHaveBeenCalled();
  });

  it('should save entry when content is not empty', () => {
    component.newEntryContent = 'New entry content';
    component.saveEntry();
    
    expect(mockStore.dispatch).toHaveBeenCalled();
    expect(component.newEntryContent).toBe('');
  });

  it('should not save entry when content is empty', () => {
    component.newEntryContent = '';
    const dispatchCount = mockStore.dispatch.calls.count();
    component.saveEntry();
    
    expect(mockStore.dispatch.calls.count()).toBe(dispatchCount);
  });

  it('should delete entry with confirmation', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    component.deleteEntry('1');
    
    expect(mockStore.dispatch).toHaveBeenCalled();
  });

  it('should not delete entry without confirmation', () => {
    spyOn(window, 'confirm').and.returnValue(false);
    const dispatchCount = mockStore.dispatch.calls.count();
    component.deleteEntry('1');
    
    expect(mockStore.dispatch.calls.count()).toBe(dispatchCount);
  });

  it('should return correct emotion color', () => {
    expect(component.getEmotionColor(EmotionType.JOY)).toContain('yellow');
    expect(component.getEmotionColor(EmotionType.SADNESS)).toContain('blue');
    expect(component.getEmotionColor(EmotionType.ANGER)).toContain('red');
  });

  it('should return correct sentiment color', () => {
    expect(component.getSentimentColor('positive')).toContain('green');
    expect(component.getSentimentColor('negative')).toContain('red');
    expect(component.getSentimentColor('neutral')).toContain('gray');
  });
});

