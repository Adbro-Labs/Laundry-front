import { Component, Inject } from '@angular/core';
import { FormArray, FormControl, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BranchStockItem } from 'src/app/shared/services/branch-stock.service';

@Component({
  selector: 'app-clear-stock-dialog',
  templateUrl: './clear-stock-dialog.component.html',
  styleUrls: ['./clear-stock-dialog.component.scss'],
})
export class ClearStockDialogComponent {
  // starts at everything in stock; 0 leaves an item as it is
  quantities: FormArray;
  remarks = new FormControl('');

  constructor(
    public dialogRef: MatDialogRef<ClearStockDialogComponent>,
    @Inject(MAT_DIALOG_DATA)
    public data: { branchName: string; items: BranchStockItem[] }
  ) {
    this.quantities = new FormArray(
      data.items.map(
        item =>
          new FormControl(item.currentStock, [
            Validators.required,
            Validators.min(0),
            Validators.max(item.currentStock),
          ])
      )
    );
  }

  quantityControl(index: number): FormControl {
    return this.quantities.at(index) as FormControl;
  }

  get usedItems(): Array<{ itemId: string; quantity: number }> {
    return this.data.items
      .map((item, index) => ({
        itemId: item.itemId,
        quantity: Number(this.quantities.at(index).value || 0),
      }))
      .filter(item => item.quantity > 0);
  }

  save(): void {
    if (this.quantities.invalid || this.usedItems.length === 0) return;
    this.dialogRef.close({
      items: this.usedItems,
      remarks: (this.remarks.value || '').trim(),
    });
  }

  close(): void {
    this.dialogRef.close();
  }
}
