
import {
  Component,
  inject,
  OnInit,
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
export class Dashboard implements OnInit, OnDestroy {

  private taskService = inject(Task);
  private analyticsService = inject(Analytics);

  private chart: Chart<'doughnut'> | null = null;

  @ViewChild('statusChart')
  set statusChart(ref: ElementRef<HTMLCanvasElement> | undefined) {
    if (!ref) return;

    const data = this.analytics();

    if (data) {
      this.createChart(ref.nativeElement, data);
    }
  }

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

    this.analyticsService.getAnalytics().subscribe({
      next: data => {
        this.analytics.set(data);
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

  private createChart(
    canvas: HTMLCanvasElement,
    data: AnalyticsData
  ): void {

    this.chart?.destroy();

    const distribution = data.distribution;

    this.chart = new Chart(canvas, {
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
          borderRadius: 8,
          spacing: 5,
          hoverOffset: 9
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        cutout: '76%',
        rotation: -90,

        animation: {
          animateRotate: true,
          animateScale: true,
          duration: 1000
        },

        plugins: {
          legend: {
            display: false
          },

          tooltip: {
            backgroundColor: '#625A72',
            titleColor: '#FFFFFF',
            bodyColor: '#FFFFFF',
            padding: 12,
            cornerRadius: 10,

            callbacks: {
              label: context => {
                const item = distribution[context.dataIndex];

                return ` ${item.status}: ${item.count} (${item.percentage} %)`;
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
