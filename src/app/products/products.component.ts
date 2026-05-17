import { Component, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NzTableModule, NzTableQueryParams } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { ProductsService } from '../products.service';
import { Product } from '../types/product';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzIconModule } from 'ng-zorro-antd/icon';

@UntilDestroy()
@Component({
  selector: 'app-products',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    FormsModule,
    NzTableModule
  ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.less'
})
export class ProductsComponent {
  loading = false;
  products: Product[] = [];
  pageIndex = 1;
  pageSize = 10;
  total = 0;

  constructor(
    private readonly cdr: ChangeDetectorRef,
    private readonly productsService: ProductsService
  ) {}

  loadDataFromServer(
    pageIndex: number,
    pageSize: number,
    sortField: string | null,
    sortOrder: string | null,
    filter: Array<{ key: string; value: string[] }>
  ): void {
    this.loading = true;
    this.productsService.getProducts(pageIndex, pageSize, sortField, sortOrder, filter)
      .pipe(untilDestroyed(this))
      .subscribe(data => {
        this.total = data.meta.total;
        this.products = data.products;
        this.loading = false;
        this.cdr.markForCheck();
        this.cdr.detectChanges();
      });
  }

  onQueryParamsChange(params: NzTableQueryParams) {
    const { pageSize, pageIndex, sort, filter } = params;
    const currentSort = sort.find(item => item.value !== null);
    const sortField = (currentSort && currentSort.key) || null;
    const sortOrder = (currentSort && currentSort.value) || null;
    this.loadDataFromServer(pageIndex, pageSize, sortField, sortOrder, filter);
    this.pageIndex = pageIndex;
    this.pageSize = pageSize;
  }
}
