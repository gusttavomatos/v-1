
import { EpiList } from './epi/epi-list/epi-list';
import { EpiDetalhe } from './epi/epi-detalhe/epi-detalhe';
import { EpiForm } from './epi/epi-form/epi-form';
import { login } from './auth/login/login';
import { Routes } from '../../node_modules/@angular/router/types/_router_module-chunk';

export const routes: Routes = [
    { path: '', redirectTo: 'epi', pathMatch: 'full' },
    { path: 'epi', component: EpiList },
    { path: 'epi/detalhe', component: EpiDetalhe },
    { path: 'epi/cadastro', component: EpiForm },
    { path: 'login', component: login},
];
