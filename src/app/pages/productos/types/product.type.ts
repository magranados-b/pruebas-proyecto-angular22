import { Product } from "../interfaces/product.interface";

export type ProductDelete = Pick<Product, 'id' | 'title'> & {
    isDeleted: boolean,
    deletedOn: string
}