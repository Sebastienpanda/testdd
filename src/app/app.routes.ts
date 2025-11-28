import {Routes} from '@angular/router';
import {ShoppingListPage} from './features/shopping-list/pages/shopping-list-page';

export const routes: Routes = [
  {
    path: "", pathMatch: "full", component: ShoppingListPage
  }
];
