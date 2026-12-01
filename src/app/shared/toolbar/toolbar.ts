import { Component, inject, OnInit, signal, WritableSignal, ChangeDetectionStrategy } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';
import { DataManagerService } from '../../services/data-manager-service';
import { DataService } from '../../services/data-service';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'toolbar',
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatSlideToggleModule
  ],
  templateUrl: './toolbar.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './toolbar.scss',
})
export class Toolbar implements OnInit {
  public checked: WritableSignal<boolean> = signal<boolean>(false);
  private router: Router = inject<Router>(Router);
  private readonly dataManagerService: DataManagerService = inject<DataManagerService>(DataManagerService);
  private readonly dataService: DataService = inject<DataService>(DataService);

  ngOnInit(): void {
    const theme: string = this.getTheme();
    this.changeTheme(theme);
  }

  public onToggleChange(event: MatSlideToggleChange): void {
    this.checked.set(event.checked);
    this.dataManagerService.setSessionStorageTheme(event.checked);
    this.changeTheme(event.checked ? 'dark' : 'light');
  }

  public onMenuClick(): void {
    this.dataService.sidenavToggle = !this.dataService.sidenavToggle();
  }

  private getTheme(): string {
    const theme: string | null = this.dataManagerService.getSessionStorageTheme();
    return theme ? theme : 'light';
  }

  private changeTheme(theme: string): void {

    if (theme === 'dark') {
      this.checked.set(true);
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    } else {
      this.checked.set(false);
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }

  }

  public logout(): void {
    this.dataManagerService.deleteSessionStorageTheme();
    this.dataManagerService.deleteSessionStorageUser();
    this.router.navigate(['login']);
  }

}
