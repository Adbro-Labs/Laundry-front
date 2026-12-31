import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InventoryItemsListComponent } from './items/items-list.component';
import { InventoryItemFormComponent } from './items/items-form.component';
import { SupplierListComponent } from './suppliers/suppliers-list.component';
import { SupplierFormComponent } from './suppliers/suppliers-form.component';
import { ReportsComponent } from './reports/reports.component';
import { AdminGuard } from 'src/app/shared/guard/admin.guard';

const routes: Routes = [
  {
    path: '',
    children: [
  { path: 'items', canActivate: [AdminGuard], component: InventoryItemsListComponent },
  { path: 'items/create', canActivate: [AdminGuard], component: InventoryItemFormComponent },
  { path: 'items/edit/:id', canActivate: [AdminGuard], component: InventoryItemFormComponent },
  { path: 'items/view/:id', canActivate: [AdminGuard], component: InventoryItemFormComponent },
  { path: 'suppliers', canActivate: [AdminGuard], component: SupplierListComponent },
  { path: 'suppliers/create', canActivate: [AdminGuard], component: SupplierFormComponent },
  { path: 'suppliers/edit/:id', canActivate: [AdminGuard], component: SupplierFormComponent },
  { path: 'suppliers/view/:id', canActivate: [AdminGuard], component: SupplierFormComponent },
  { path: 'purchase-invoices', canActivate: [AdminGuard], loadChildren: () => import('./purchase-invoices/purchase-invoice.module').then(m => m.PurchaseInvoiceModule) },
  { path: 'payments', canActivate: [AdminGuard], loadChildren: () => import('./payments/payments.module').then(m => m.PaymentsModule) },
  { path: 'allocations', canActivate: [AdminGuard], loadChildren: () => import('./allocations/allocations.module').then(m => m.AllocationsModule) },
  // branch logins open this one too, and see only their own branch
  { path: 'branch-stock', loadChildren: () => import('./branch-stock/branch-stock.module').then(m => m.BranchStockModule) },
  { path: 'reports', canActivate: [AdminGuard], component: ReportsComponent },
      // purchase invoices, payments, allocations routes will be added similarly when components exist
    ],
  },
];

@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class InventoryRoutingModule {}
