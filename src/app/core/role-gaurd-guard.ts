import { CanActivateFn } from '@angular/router';

export const roleGaurdGuard: CanActivateFn = (route, state) => {
  return true;
};
