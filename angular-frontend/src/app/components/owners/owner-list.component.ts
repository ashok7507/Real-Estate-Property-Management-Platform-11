import { Component, OnInit } from '@angular/core';
import { Owner } from '../../models/owner';
import { OwnerService } from '../../services/owner.service';

@Component({
  selector: 'app-owner-list',
  templateUrl: './owner-list.component.html',
  styleUrls: ['./owner-list.component.css']
})
export class OwnerListComponent implements OnInit {

  owners: Owner[] = [];
  filteredOwners: Owner[] = [];
  searchKeyword = '';

  loading = false;
  errorMessage = '';

  constructor(private ownerService: OwnerService) { }

  ngOnInit(): void {
    this.loadOwners();
  }

  loadOwners(): void {
    this.loading = true;
    this.errorMessage = '';

    this.ownerService.getOwners().subscribe({
      next: (data) => {
        this.owners = data;
        this.filterOwners();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading owners:', error);
        this.errorMessage = 'Unable to load owners. Please check backend connection.';
        this.loading = false;
      }
    });
  }

  filterOwners(): void {
    const keyword = this.searchKeyword.toLowerCase();

    this.filteredOwners = this.owners.filter(owner =>
      `${owner.firstName} ${owner.lastName} ${owner.email}`
        .toLowerCase()
        .includes(keyword)
    );
  }

  deleteOwner(id: number): void {
    if (confirm('Are you sure you want to delete this owner?')) {
      this.ownerService.deleteOwner(id).subscribe({
        next: () => this.loadOwners(),
        error: (error) => {
          console.error('Error deleting owner:', error);
          this.errorMessage = 'Unable to delete owner.';
        }
      });
    }
  }
}
