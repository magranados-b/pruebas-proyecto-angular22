import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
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
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './lista-productos.scss',
})
export class ListaProductos {

}
