import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Breadcrumb } from '../../../shared/breadcrumb/breadcrumb';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-lista-productos',
  imports: [
    MatCardModule,
    MatDividerModule,
    Breadcrumb
  ],
  templateUrl: './lista-productos.html',
  styleUrl: './lista-productos.scss',
})
export class ListaProductos {

}
