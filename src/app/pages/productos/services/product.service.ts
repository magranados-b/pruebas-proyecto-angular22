import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ProductsResponse } from '../interfaces/product-response.interface';
import { ProductDelete } from '../types/product.type';

@Service()
export class ProductService {
  private readonly httpClient: HttpClient = inject<HttpClient>(HttpClient);
  private readonly url: string = environment.products;

  public getProducts(limit: number = 5, skip: number = 0): Observable<ProductsResponse> {
    const headers: HttpHeaders = new HttpHeaders({
      Authorization: 'Bearer: ',
    });

    const params: HttpParams = new HttpParams()
      .append('limit', limit)
      .append('skip', skip)
      .append('select', 'id,title,price,stock');

    return this.httpClient.get<ProductsResponse>(this.url, { headers, params });
  }

  public deleteProduct(id: number): Observable<ProductDelete> {
    return this.httpClient.delete<ProductDelete>(`${this.url}/${id}`);
  }
}
