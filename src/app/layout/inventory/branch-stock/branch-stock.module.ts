import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../../../shared/modules/material/material.module';
import { BranchStockComponent } from './branch-stock.component';
import { ClearStockDialogComponent } from './clear-stock-dialog.component';

const routes: Routes = [{ path: '', component: BranchStockComponent }];

@NgModule({
  declarations: [BranchStockComponent, ClearStockDialogComponent],
  imports: [
    CommonModule,
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes),
  ],
})
export class BranchStockModule {}
