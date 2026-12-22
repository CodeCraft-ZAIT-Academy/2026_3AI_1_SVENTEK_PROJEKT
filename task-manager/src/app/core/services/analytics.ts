import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface TaskDistribution {
  status: string;
  count: number;
  percentage: number;
}

export interface AnalyticsData {
  totalTasks: number;
  completedTasks: number;
  completionRate: number;
  distribution: TaskDistribution[];
}

@Injectable({
  providedIn: 'root'
})
export class Analytics {

  private http = inject(HttpClient);

  private apiUrl = 'http://127.0.0.1:8000/analytics';

  getAnalytics(): Observable<AnalyticsData> {
    return this.http.get<AnalyticsData>(this.apiUrl);
  }
}