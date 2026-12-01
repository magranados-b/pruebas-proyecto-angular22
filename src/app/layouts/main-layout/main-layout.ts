import { Component, inject, WritableSignal, ChangeDetectionStrategy } from '@angular/core';
import { Toolbar } from '../../shared/toolbar/toolbar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { DataService } from '../../services/data-service';
import { RouterOutlet } from '@angular/router';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  imports: [
    Toolbar,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatSlideToggleModule,
    MatSidenavModule,
    MatListModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './main-layout.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './main-layout.scss',
})
export class MainLayout {
  private readonly dataService: DataService = inject<DataService>(DataService);
  public sidebarOpened: WritableSignal<boolean> = this.dataService.sidenavToggle;

  public sidenavOpenChange(): void {

    if (this.sidebarOpened()) {
      this.dataService.sidenavToggle = false;
    }

  }

}
