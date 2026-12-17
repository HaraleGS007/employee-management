import { HttpInterceptorFn } from '@angular/common/http';

export const mainInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req);
};
