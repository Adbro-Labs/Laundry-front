import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from 'src/app/shared/services/auth.service';
import {
  BranchStockItem,
  BranchStockService,
} from 'src/app/shared/services/branch-stock.service';
import { BranchService } from 'src/app/shared/services/measure.service';
import { ClearStockDialogComponent } from './clear-stock-dialog.component';

@Component({
  selector: 'app-branch-stock',
  templateUrl: './branch-stock.component.html',
  styleUrls: ['./branch-stock.component.scss'],
})
export class BranchStockComponent implements OnInit {
  isAdmin = false;
  branches = [];
  branchControl = new FormControl('');
  view: any = null;
  loading = false;
  error = '';

  constructor(
    private svc: BranchStockService,
    private branchSvc: BranchService,
    private auth: AuthService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.auth.getUserRole() === 'ADMIN';
    if (!this.isAdmin) {
      this.load();
      return;
    }
    this.branchSvc.getAllBranch().subscribe((res: any) => {
      this.branches = res.data || res || [];
    });
    this.branchControl.valueChanges.subscribe(branchId => this.load(branchId));
  }

  load(branchId?: string): void {
    this.view = null;
    this.error = '';
    this.loading = true;
    this.svc.getBranchView(branchId).subscribe(
      (res: any) => {
        // ignore a slow answer for a branch that is no longer selected
        if (this.isAdmin && branchId !== this.branchControl.value) return;
        this.view = res.data;
        this.loading = false;
      },
      err => {
        if (this.isAdmin && branchId !== this.branchControl.value) return;
        this.error =
          err?.error?.message || 'Something went wrong. Please try again.';
        this.loading = false;
      }
    );
  }

  get itemsInStock(): BranchStockItem[] {
    return (this.view?.stock || []).filter(item => item.currentStock > 0);
  }

  clear(items: BranchStockItem[]): void {
    const branch = this.view.branch;
    this.dialog
      .open(ClearStockDialogComponent, {
        width: '560px',
        maxWidth: '95vw',
        maxHeight: '90vh',
        data: { branchName: branch.branchName, items },
      })
      .afterClosed()
      .subscribe(result => {
        if (!result) return;
        this.svc
          .recordUsage(branch._id, result.items, result.remarks)
          .subscribe(
            (res: any) => {
              if (branch._id === this.branchControl.value) this.view = res.data;
              this.snackBar.open('Used stock cleared', 'OK', {
                duration: 2000,
              });
            },
            err => {
              this.snackBar.open(
                err?.error?.message ||
                  'Something went wrong. Please try again.',
                'OK',
                { duration: 4000 }
              );
              if (branch._id === this.branchControl.value)
                this.load(branch._id);
            }
          );
      });
  }
}
