
import {
  Component,
  inject,
  OnInit,
  AfterViewInit,
  OnDestroy,
  signal,
  ElementRef,
  ViewChild
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { Chart, registerables } from 'chart.js';

import { Task } from '../../core/services/task';
import { Analytics, AnalyticsData } from '../../core/services/analytics';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit, AfterViewInit, OnDestroy {

  private taskService = inject(Task);
  private analyticsService = inject(Analytics);

  @ViewChild('statusChart')
  chartCanvas!: ElementRef<HTMLCanvasElement>;

  private chart: Chart<'doughnut'> | null = null;

  tasks = this.taskService.tasks;
  totalTasks = this.taskService.totalTasks;
  completedTasks = this.taskService.completedTasks;

  analytics = signal<AnalyticsData | null>(null);
  analyticsError = signal<string | null>(null);

  pendingTasks = () =>
    this.tasks().filter(task => task.status === 'Čaká').length;

  inProgressTasks = () =>
    this.tasks().filter(task => task.status === 'Prebieha').length;

  ngOnInit(): void {
    this.taskService.loadTasks();
  }

  ngAfterViewInit(): void {
    this.analyticsService.getAnalytics().subscribe({
      next: data => {
        this.analytics.set(data);
        this.createChart(data);

        console.log('R API – analytické údaje:', data);
      },
      error: error => {
        console.error('Chyba pri načítaní R API:', error);
        this.analyticsError.set(
          'Nepodarilo sa načítať analytické údaje.'
        );
      }
    });
  }

  private createChart(data: AnalyticsData): void {

    if (this.chart) {
      this.chart.destroy();
    }

    const distribution = data.distribution;

    this.chart = new Chart(this.chartCanvas.nativeElement, {
      type: 'doughnut',

      data: {
        labels: distribution.map(item => item.status),

        datasets: [{
          data: distribution.map(item => item.count),

          backgroundColor: [
            '#E9A8C2',
            '#F29A83',
            '#80B99A'
          ],

          borderWidth: 0,
          hoverOffset: 10,
          spacing: 5
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        cutout: '72%',

        plugins: {
          legend: {
            display: false
          },

          tooltip: {
            callbacks: {
              label: context => {
                const index = context.dataIndex;
                const item = distribution[index];

                return `${item.status}: ${item.count} (${item.percentage} %)`;
              }
            }
          }
        }
      }
    });
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }
}
