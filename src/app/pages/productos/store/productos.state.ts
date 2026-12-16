import { Product } from '../interfaces/product.interface';
import { createEntityAdapter, EntityState } from '@ngrx/entity';

export interface ProductsState extends EntityState<Product> {
  loading: boolean;
  error: string | null;
}

export const productsAdapter = createEntityAdapter<Product>({
  selectId: (product: Product): number => product.id,
});

export const initialProductsState: ProductsState = productsAdapter.getInitialState({
  loading: false,
  error: null
});

