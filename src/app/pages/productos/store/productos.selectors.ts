import { createFeature, createFeatureSelector } from '@ngrx/store';
import { productsAdapter, ProductsState } from './productos.state';
import { createSelector } from '@ngrx/store';
import { productsReducer } from './productos.reducer';

// export const selectProductsState = createFeatureSelector<ProductsState>('products');

// export const { selectIds, selectEntities, selectAll, selectTotal } = productsAdapter.getSelectors(selectProductsState);

// export const selectProductsLoading = createSelector(
//   selectProductsState,
//   (state: ProductsState): boolean => state.loading,
// );

// export const selectProductsError = createSelector(
//   selectProductsState,
//   (state: ProductsState): string | null => state.error,
// );

export const productsFeature = createFeature({
  name: 'products',
  reducer: productsReducer,
});

export const { selectAll } = productsAdapter.getSelectors(productsFeature.selectProductsState);
