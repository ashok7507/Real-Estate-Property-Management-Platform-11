
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { Property } from '../../models/property';
import { Owner } from '../../models/owner';

import { PropertyService } from '../../services/property.service';
import { OwnerService } from '../../services/owner.service';

@Component({
  selector: 'app-property-form',
  templateUrl: './property-form.component.html',
  styleUrls: ['./property-form.component.css']
})
export class PropertyFormComponent implements OnInit {

  property: Property = {
    title: '',
    description: '',
    propertyType: '',
    location: '',
    price: 0,
    bedrooms: 0,
    bathrooms: 0,
    status: 'AVAILABLE',
    owner: {} as Owner
  };

  owners: Owner[] = [];

  isEditMode = false;
  loading = false;
  errorMessage = '';

  constructor(
    private propertyService: PropertyService,
    private ownerService: OwnerService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadOwners();

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.loadProperty(Number(id));
    }
  }

  loadOwners(): void {
    this.ownerService.getOwners().subscribe({
      next: (data) => {
        this.owners = data;
      },
      error: (error) => {
        console.error('Error loading owners:', error);
        this.errorMessage = 'Unable to load owners.';
      }
    });
  }

  loadProperty(id: number): void {
    this.loading = true;

    this.propertyService.getProperty(id).subscribe({
      next: (data) => {
        this.property = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading property:', error);
        this.errorMessage = 'Unable to load property details.';
        this.loading = false;
      }
    });
  }

  saveProperty(): void {
    if (!this.property.owner?.id) {
      this.errorMessage = 'Please select an owner.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const request = this.isEditMode && this.property.id
      ? this.propertyService.updateProperty(this.property.id, this.property)
      : this.propertyService.saveProperty(this.property);

    request.subscribe({
      next: () => {
        this.router.navigate(['/properties']);
      },
      error: (error) => {
        console.error('Error saving property:', error);
        this.errorMessage = 'Unable to save property. Please check the entered details.';
        this.loading = false;
      }
    });
  }
}
