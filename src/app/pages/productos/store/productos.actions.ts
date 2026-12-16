import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Product } from '../interfaces/product.interface';
import { Update } from '@ngrx/entity';

export const ProductsActions = createActionGroup({
  source: 'Products',
  events: {
    'Load Products': emptyProps(),
    'Load Products Success': props<{ products: Product[] }>(),
    'Load Products Failure': props<{ error: string }>(),
    'Add Product': props<{ product: Product }>(),
    'Remove Product': props<{ id: number }>(),
    'Update Product': props<{ product: Update<Product> }>(),
  },
});
