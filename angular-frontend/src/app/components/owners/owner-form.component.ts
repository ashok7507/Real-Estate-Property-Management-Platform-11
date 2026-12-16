import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Owner } from '../../models/owner';
import { OwnerService } from '../../services/owner.service';

@Component({
  selector: 'app-owner-form',
  templateUrl: './owner-form.component.html',
  styleUrls: ['./owner-form.component.css']
})
export class OwnerFormComponent implements OnInit {

  owner: Owner = {
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  };

  isEditMode = false;
  loading = false;
  errorMessage = '';

  constructor(
    private ownerService: OwnerService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.loading = true;

      this.ownerService.getOwner(Number(id)).subscribe({
        next: (data) => {
          this.owner = data;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading owner:', error);
          this.errorMessage = 'Unable to load owner details.';
          this.loading = false;
        }
      });
    }
  }

  saveOwner(): void {
    this.loading = true;
    this.errorMessage = '';

    const request = this.isEditMode && this.owner.id
      ? this.ownerService.updateOwner(this.owner.id, this.owner)
      : this.ownerService.saveOwner(this.owner);

    request.subscribe({
      next: () => {
        this.router.navigate(['/owners']);
      },
      error: (error) => {
        console.error('Error saving owner:', error);
        this.errorMessage = 'Unable to save owner. Please check the entered details.';
        this.loading = false;
      }
    });
  }
}
