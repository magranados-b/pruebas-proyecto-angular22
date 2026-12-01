import { HttpInterceptorFn } from '@angular/common/http';
import { DataManagerService } from '../services/data-manager-service';
import { inject } from '@angular/core';
import { User } from '../interfaces/user';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const dataManagerService: DataManagerService = inject<DataManagerService>(DataManagerService);
  const user: User | null = dataManagerService.getSessionStorageUser();

  if (req.url.includes('/login') && !user) {
    return next(req);
  }

  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${user?.accessToken}`
    }
  });

  return next(authReq);
};
