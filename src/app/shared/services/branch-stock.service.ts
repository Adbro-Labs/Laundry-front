import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

export interface BranchStockItem {
  itemId: string;
  itemName: string;
  unit: string;
  received: number;
  used: number;
  currentStock: number;
}

@Injectable({ providedIn: 'root' })
export class BranchStockService {
  constructor(private http: HttpClient) {}

  // A branch login leaves branchId out and gets its own branch
  getBranchView(branchId?: string) {
    let url = environment.apiUrl + 'branch-stock';
    if (branchId) url += `?branchId=${branchId}`;
    return this.http.get(url);
  }

  recordUsage(
    branchId: string,
    items: Array<{ itemId: string; quantity: number }>,
    remarks: string
  ) {
    const url = environment.apiUrl + 'branch-stock/usage';
    return this.http.post(url, { branchId, items, remarks });
  }
}
