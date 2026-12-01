import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterModule } from '@angular/router';
import { BreadcrumbData } from '../../interfaces/breadcrumb-data';

@Component({
  selector: 'app-breadcrumb',
  imports: [
    MatIconModule,
    RouterLink,
    RouterModule
  ],
  templateUrl: './breadcrumb.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './breadcrumb.scss',
})
export class Breadcrumb {
  public items: BreadcrumbData[] = [];

  ngOnInit(): void {
    this.setBreadcrumb();
  }

  private setBreadcrumb(): void {
    const path = window.location.pathname;

    if (path === '/home') {
      this.items = [
        {
          label: 'Home'
        }
      ];
      return;
    }

    if (path === '/Usuarios') {
      this.items = [
        {
          label: 'Users'
        }
      ];
      return;
    }

    if (path === '/users/new') {
      this.items = [
        {
          label: 'Usuarios',
          url: '/users'
        },
        {
          label: 'Nuevo usuario'
        }
      ];
      return;
    }

    if (path.startsWith('/users/edit/')) {
      this.items = [
        {
          label: 'Usuarios',
          url: '/users'
        },
        {
          label: 'Editar usuario'
        }
      ];
      return;
    }

    if (/^\/users\/\d+$/.test(path)) {
      this.items = [
        {
          label: 'Usuarios',
          url: '/users'
        },
        {
          label: 'Detalle usuario'
        }
      ];
    }

    if (path === '/products') {
      this.items = [
        {
          label: 'Productos'
        }
      ];
      return;
    }
  }
}
