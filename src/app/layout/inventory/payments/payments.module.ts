import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MaterialModule } from '../../../shared/modules/material/material.module';
import { PaymentsListComponent } from './payments-list.component';
import { PaymentsFormComponent } from './payments-form.component';
import { ChequesListComponent } from './cheques/cheques-list.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PipesModule } from '../../../shared/pipes/pipes.module';

const routes: Routes = [
  { path: '', component: PaymentsListComponent },
  { path: 'create', component: PaymentsFormComponent },
  { path: 'cheques', component: ChequesListComponent },
];

@NgModule({
  declarations: [
    PaymentsListComponent,
    PaymentsFormComponent,
    ChequesListComponent,
  ],
  imports: [
    CommonModule,
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,
    PipesModule,
    RouterModule.forChild(routes),
  ],
})
export class PaymentsModule {}
