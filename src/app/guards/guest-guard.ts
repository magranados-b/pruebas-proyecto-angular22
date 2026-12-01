import { CanActivateFn, Router } from '@angular/router';
import { DataManagerService } from '../services/data-manager-service';
import { inject } from '@angular/core';
import { User } from '../interfaces/user';

export const guestGuard: CanActivateFn = (route, state) => {
  const dataManagerService: DataManagerService = inject<DataManagerService>(DataManagerService);
  const router: Router = inject<Router>(Router);
  const user: User | null = dataManagerService.getSessionStorageUser();

  if (user) {
    router.navigate(['/home']);
    return false;
  } else {
    return true;
  }
};
