import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {HttpClientModule} from '@angular/common/http';
import {MatIconModule} from '@angular/material/icon';
import {MatCardModule} from '@angular/material/card';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import{StudentsTableComponent}from './shared/components/students-table/students-table.component';
// GetConfirmComponent removed from imports because it lacks an Angular decorator
import { StudentsFormComponent } from './shared/components/students-form/students-form.component';
import { StudentsDashboardComponent } from './shared/components/students-dashboard/students-dashboard.component';
@NgModule({
  declarations: [
    AppComponent,
StudentsTableComponent,
    StudentsDashboardComponent,
     AppComponent,
   StudentsFormComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule ,
    BrowserModule,
   MatButtonModule,
   HttpClientModule,
   MatIconModule,
   MatCardModule,
   MatSnackBarModule,
   MatDialogModule,
   BrowserAnimationsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
