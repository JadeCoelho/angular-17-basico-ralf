import { CanActivateFn, Router } from '@angular/router';

export const rotaGuard: CanActivateFn = (route, state) => {
  const rota = new Router();
  if (localStorage.getItem('nome') === 'Jade') {
    return true;
  } else {
    rota.navigateByUrl('/pag1');
    return false;
  }
};
