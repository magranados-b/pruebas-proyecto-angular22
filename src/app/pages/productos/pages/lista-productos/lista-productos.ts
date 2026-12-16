import {
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
  Signal,
  WritableSignal,
} from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Breadcrumb } from '../../../../shared/breadcrumb/breadcrumb';
import { MatDividerModule } from '@angular/material/divider';
import { ProductService } from '../../services/product.service';
import { ProductsResponse } from '../../interfaces/product-response.interface';
import { HttpErrorResponse } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { ProductsActions } from '../../store/productos.actions';
import { AppState } from '../../../../interfaces/app-state.interface';
import { Product } from '../../interfaces/product.interface';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ProductDelete } from '../../types/product.type';
import { productsFeature, selectAll } from '../../store/productos.selectors';

@Component({
  selector: 'app-lista-productos',
  imports: [
    MatCardModule,
    MatDividerModule,
    Breadcrumb,
    MatPaginatorModule,
    MatSortModule,
    MatProgressSpinner,
    MatIconModule,
    MatTableModule,
  ],
  templateUrl: './lista-productos.html',
  styleUrl: './lista-productos.scss',
})
export class ListaProductos implements OnInit {
  public displayedColumns: string[] = ['title', 'price', 'stock', 'edit', 'delete', 'detail'];
  private readonly productsService: ProductService = inject<ProductService>(ProductService);
  private readonly store: Store<AppState> = inject<Store<AppState>>(Store);
  private readonly destroyRef: DestroyRef = inject<DestroyRef>(DestroyRef);
  protected readonly products: Signal<Product[]> = this.store.selectSignal(selectAll);
  protected readonly loading: Signal<boolean> = this.store.selectSignal(productsFeature.selectLoading);
  protected readonly error: Signal<string | null> = this.store.selectSignal(productsFeature.selectError);
  public total: WritableSignal<number> = signal<number>(0);
  public limit: WritableSignal<number> = signal<number>(5);
  public skip: WritableSignal<number> = signal<number>(0);

  ngOnInit(): void {
    this.getProductos();
  }

  private getProductos(): void {
    this.store.dispatch(ProductsActions.loadProducts());

    this.productsService
      .getProducts(this.limit(), this.skip())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response: ProductsResponse) => {
          this.store.dispatch(ProductsActions.loadProductsSuccess({ products: response.products }));
          this.total.set(response.total);
        },
        error: (error: unknown) => {
          const message: string =
            error instanceof HttpErrorResponse
              ? error.message
              : 'Ha ocurrido un error inesperado al obtener productos';

          this.store.dispatch(ProductsActions.loadProductsFailure({ error: message }));
        },
      });
  }

  public deleteProducto(id: number): void {
    this.productsService
      .deleteProduct(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (productDelete: ProductDelete) => {
          this.store.dispatch(ProductsActions.removeProduct({ id: productDelete.id }));
        },
        error: (error: unknown) => {
          const message: string =
            error instanceof HttpErrorResponse
              ? error.message
              : 'Ha ocurrido un error inesperado al eliminar el producto';

          this.store.dispatch(ProductsActions.loadProductsFailure({ error: message }));
        },
      });
  }

  public onPageChange(event: PageEvent): void {
    this.limit.set(event.pageSize);
    this.skip.set(event.pageIndex * event.pageSize);
    this.getProductos();
  }
}
