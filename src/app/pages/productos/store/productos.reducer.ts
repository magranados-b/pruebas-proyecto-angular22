import { createReducer, on } from '@ngrx/store';
import { initialProductsState, productsAdapter, ProductsState } from './productos.state';
import { ProductsActions } from './productos.actions';

export const productsReducer = createReducer(
  initialProductsState,
  on(
    ProductsActions.loadProducts,
    (state: ProductsState): ProductsState => ({ ...state, error: null, loading: true }),
  ),
  on(
    ProductsActions.loadProductsSuccess,
    (state: ProductsState, { products }): ProductsState =>
      productsAdapter.setAll(products, {
        ...state,
        loading: false,
        error: null,
      }),
  ),
  on(
    ProductsActions.loadProductsFailure,
    (state: ProductsState, { error }): ProductsState => ({
      ...state,
      loading: false,
      error: error,
    }),
  ),
  on(
    ProductsActions.addProduct,
    (state: ProductsState, { product }): ProductsState => productsAdapter.addOne(product, state),
  ),
  on(
    ProductsActions.removeProduct,
    (state: ProductsState, { id }): ProductsState => productsAdapter.removeOne(id, state),
  ),
  on(
    ProductsActions.updateProduct,
    (state: ProductsState, { product }): ProductsState => productsAdapter.updateOne(product, state),
  ),
);
