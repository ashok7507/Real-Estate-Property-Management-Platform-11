import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Property } from '../../models/property';
import { PropertyService } from '../../services/property.service';

interface DashboardStats {
  totalOwners: number;
  totalProperties: number;
  availableProperties: number;
  rentedProperties: number;
  totalPropertyValue: number;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  stats: DashboardStats = {
    totalOwners: 0,
    totalProperties: 0,
    availableProperties: 0,
    rentedProperties: 0,
    totalPropertyValue: 0
  };

  properties: Property[] = [];
  loading = true;
  errorMessage = '';

  private dashboardApi =
    'http://13.127.92.229:8080/api/v1/dashboard/stats';

  constructor(
    private http: HttpClient,
    private propertyService: PropertyService
  ) {}

  ngOnInit(): void {
    this.loadDashboardStats();
    this.loadProperties();
  }

  loadDashboardStats(): void {
    this.http.get<DashboardStats>(this.dashboardApi).subscribe({
      next: (data) => {
        this.stats = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Dashboard API error:', error);
        this.errorMessage = 'Unable to load dashboard statistics.';
        this.loading = false;
      }
    });
  }

  loadProperties(): void {
    this.propertyService.getProperties().subscribe({
      next: (data) => {
        this.properties = data.slice(0, 3);
      },
      error: (error) => {
        console.error('Properties loading error:', error);
      }
    });
  }
}
