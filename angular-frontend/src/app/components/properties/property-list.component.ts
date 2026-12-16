
import { Component, OnInit } from '@angular/core';
import { Property } from '../../models/property';
import { PropertyService } from '../../services/property.service';

@Component({
  selector: 'app-property-list',
  templateUrl: './property-list.component.html',
  styleUrls: ['./property-list.component.css']
})
export class PropertyListComponent implements OnInit {

  properties: Property[] = [];
  filteredProperties: Property[] = [];
  searchKeyword = '';

  loading = false;
  errorMessage = '';

  constructor(private propertyService: PropertyService) { }

  ngOnInit(): void {
    this.loadProperties();
  }

  loadProperties(): void {
    this.loading = true;
    this.errorMessage = '';

    this.propertyService.getProperties().subscribe({
      next: (data) => {
        this.properties = data;
        this.filterProperties();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading properties:', error);
        this.errorMessage = 'Unable to load properties. Please check backend connection.';
        this.loading = false;
      }
    });
  }

  filterProperties(): void {
    const keyword = this.searchKeyword.toLowerCase();

    this.filteredProperties = this.properties.filter(property =>
      `${property.title} ${property.location} ${property.propertyType} ${property.status}`
        .toLowerCase()
        .includes(keyword)
    );
  }

  deleteProperty(id: number): void {
    if (confirm('Are you sure you want to delete this property?')) {
      this.propertyService.deleteProperty(id).subscribe({
        next: () => this.loadProperties(),
        error: (error) => {
          console.error('Error deleting property:', error);
          this.errorMessage = 'Unable to delete property.';
        }
      });
    }
  }
}
