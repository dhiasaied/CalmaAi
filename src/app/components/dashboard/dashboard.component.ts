import { Component, OnInit, OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { AppState } from '../../store/app.state';
import { JournalStats, JournalEntry } from '../../models/journal.model';
import { EmotionType } from '../../models/emotion.model';
import * as JournalActions from '../../store/journal/journal.actions';
import { selectJournalEntries, selectJournalStats } from '../../store/journal/journal.selectors';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { EmotionUtilsService } from '../../services/emotion-utils.service';
import { APP_CONSTANTS } from '../../constants/app.constants';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit, OnDestroy {
  stats$: Observable<JournalStats | null>;
  entries$: Observable<JournalEntry[]>;
  private destroy$ = new Subject<void>();
  
  // Graphiques
  public lineChartData: ChartConfiguration['data'] = {
    datasets: [
      {
        data: [],
        label: 'Mood',
        backgroundColor: APP_CONSTANTS.CHART.COLORS.PRIMARY_ALPHA,
        borderColor: APP_CONSTANTS.CHART.COLORS.PRIMARY,
        pointBackgroundColor: APP_CONSTANTS.CHART.COLORS.PRIMARY,
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: APP_CONSTANTS.CHART.COLORS.PRIMARY,
        fill: 'origin',
      }
    ],
    labels: []
  };

  public lineChartOptions: ChartConfiguration['options'] = {
    elements: {
      line: {
        tension: 0.5
      }
    },
    scales: {
      y: {
        min: APP_CONSTANTS.CHART.MOOD_RANGE.MIN,
        max: APP_CONSTANTS.CHART.MOOD_RANGE.MAX,
        beginAtZero: true
      }
    },
    plugins: {
      legend: { display: true },
      title: {
        display: true,
        text: 'Mood Evolution'
      }
    }
  };

  public lineChartType: ChartType = 'line';

  public pieChartData: ChartData<'pie'> = {
    labels: [],
    datasets: [{
      data: [],
      backgroundColor: APP_CONSTANTS.CHART.COLORS.BACKGROUND_COLORS
    }]
  };

  public pieChartOptions: ChartConfiguration['options'] = {
    plugins: {
      legend: {
        display: true,
        position: 'bottom'
      },
      title: {
        display: true,
        text: 'Emotion Distribution'
      }
    }
  };

  public pieChartType: ChartType = 'pie';

  constructor(
    private store: Store<AppState>,
    public emotionUtils: EmotionUtilsService
  ) {
    this.stats$ = this.store.select(selectJournalStats);
    this.entries$ = this.store.select(selectJournalEntries);
  }

  ngOnInit(): void {
    this.store.dispatch(JournalActions.loadJournalEntries());
    this.store.dispatch(JournalActions.loadJournalStats());
    
    this.entries$
      .pipe(takeUntil(this.destroy$))
      .subscribe(entries => {
        this.updateCharts(entries);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  updateCharts(entries: JournalEntry[]): void {
    // Préparer les données pour le graphique de ligne (humeur)
    const sortedEntries = [...entries]
      .filter(e => e.emotionAnalysis?.score !== undefined)
      .sort((a, b) => a.date.getTime() - b.date.getTime())
      .slice(-APP_CONSTANTS.CHART.DAYS_TO_DISPLAY);

    const moodData = sortedEntries.map(e => e.emotionAnalysis?.score || 0);
    const labels = sortedEntries.map(e => e.date.toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' }));

    this.lineChartData = {
      ...this.lineChartData,
      datasets: [{
        ...this.lineChartData.datasets[0],
        data: moodData
      }],
      labels: labels
    };

    // Préparer les données pour le graphique en camembert (émotions)
    const emotionCounts: Record<string, number> = {};
    entries.forEach(entry => {
      if (entry.emotionAnalysis?.primaryEmotion) {
        const emotion = entry.emotionAnalysis.primaryEmotion;
        emotionCounts[emotion] = (emotionCounts[emotion] || 0) + 1;
      }
    });

    const emotionLabels = Object.keys(emotionCounts).map(e => 
      this.emotionUtils.getEmotionLabel(e)
    );
    const emotionValues = Object.values(emotionCounts);

    this.pieChartData = {
      labels: emotionLabels,
      datasets: [{
        data: emotionValues,
        backgroundColor: APP_CONSTANTS.CHART.COLORS.BACKGROUND_COLORS.slice(0, emotionLabels.length)
      }]
    };
  }

  getMoodIcon(score: number): string {
    return this.emotionUtils.getMoodIcon(score);
  }

  getStreakIcon(streak: number): string {
    return this.emotionUtils.getStreakIcon(streak);
  }

  getEmotionLabel(emotion: string): string {
    return this.emotionUtils.getEmotionLabel(emotion);
  }
}
