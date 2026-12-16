import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';

import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ChatbotComponent } from './components/chatbot/chatbot.component';
import { OwnerListComponent } from './components/owners/owner-list.component';
import { OwnerFormComponent } from './components/owners/owner-form.component';
import { PropertyListComponent } from './components/properties/property-list.component';
import { PropertyFormComponent } from './components/properties/property-form.component';

const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },

  { path: 'dashboard', component: DashboardComponent },

  { path: 'owners', component: OwnerListComponent },
  { path: 'add-owner', component: OwnerFormComponent },
  { path: 'edit-owner/:id', component: OwnerFormComponent },

  { path: 'properties', component: PropertyListComponent },
  { path: 'add-property', component: PropertyFormComponent },
  { path: 'edit-property/:id', component: PropertyFormComponent },

  { path: '**', redirectTo: '/dashboard' }
];

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    ChatbotComponent,
    OwnerListComponent,
    OwnerFormComponent,
    PropertyListComponent,
    PropertyFormComponent
  ],

  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot(routes)
  ],

  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
