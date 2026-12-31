import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaymentService } from 'src/app/shared/services/payment.service';
import { PurchaseInvoiceViewDialogComponent } from '../../purchase-invoices/purchase-invoice-view-dialog.component';

@Component({
  selector: 'app-cheques-list',
  templateUrl: './cheques-list.component.html',
  styleUrls: ['./cheques-list.component.scss'],
})
export class ChequesListComponent implements OnInit {
  cheques = [];
  loading = false;
  showControl = new FormControl('PENDING');

  constructor(
    private svc: PaymentService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.load();
    this.showControl.valueChanges.subscribe(() => this.load());
  }

  load(): void {
    const show = this.showControl.value;
    this.loading = true;
    this.svc.getCheques(show).subscribe(
      (res: any) => {
        if (show !== this.showControl.value) return;
        this.cheques = res.data || [];
        this.loading = false;
      },
      () => {
        this.loading = false;
        this.showError();
      }
    );
  }

  get pendingTotal(): number {
    return this.cheques
      .filter(cheque => cheque.chequeStatus === 'PENDING')
      .reduce((total, cheque) => total + Number(cheque.amount || 0), 0);
  }

  // Whole days from today to the cheque date: 0 is today, below 0 is past
  daysLeft(cheque: any): number {
    const now = new Date();
    const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const day = 24 * 60 * 60 * 1000;
    return Math.round((new Date(cheque.chequeDate).getTime() - today) / day);
  }

  statusText(cheque: any): string {
    if (cheque.chequeStatus === 'CLEARED') return 'Cleared';
    if (cheque.chequeStatus === 'BOUNCED') return 'Bounced';
    const days = this.daysLeft(cheque);
    if (days < 0) return 'Date passed';
    if (days === 0) return 'Due today';
    return days === 1 ? 'Due tomorrow' : `Due in ${days} days`;
  }

  isDue(cheque: any): boolean {
    return cheque.chequeStatus === 'PENDING' && this.daysLeft(cheque) <= 0;
  }

  setStatus(cheque: any, chequeStatus: 'CLEARED' | 'BOUNCED'): void {
    const question =
      chequeStatus === 'CLEARED'
        ? `Mark cheque ${cheque.referenceNumber} as cleared? Its invoices will be settled.`
        : `Mark cheque ${cheque.referenceNumber} as bounced? Its invoices will go back to pending.`;
    if (!confirm(question)) return;

    this.svc.updateChequeStatus(cheque._id, chequeStatus).subscribe(
      () => {
        this.snackBar.open(
          chequeStatus === 'CLEARED'
            ? 'Cheque cleared and invoices settled'
            : 'Cheque bounced. Its invoices are pending again',
          'OK',
          { duration: 3000 }
        );
        this.load();
      },
      err => {
        this.showError(err?.error?.message);
        this.load();
      }
    );
  }

  viewInvoice(id: string): void {
    this.dialog.open(PurchaseInvoiceViewDialogComponent, {
      width: '560px',
      data: { id },
    });
  }

  private showError(message?: string): void {
    this.snackBar.open(
      message || 'Something went wrong. Please try again.',
      'OK',
      { duration: 3000 }
    );
  }
}
