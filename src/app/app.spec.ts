import {describe} from 'vitest';
import {By} from '@angular/platform-browser';
import {ShoppingListPage} from './features/shopping-list/pages/shopping-list-page';
import {TestBed} from '@angular/core/testing';
import {App} from "./app"
import {provideRouter, Router} from '@angular/router';

describe("App", () => {
  it('should navigate to ShoppingListPage with path "" ', async () => {
    const fixture = TestBed.configureTestingModule({
      providers: [provideRouter([{path: "", pathMatch: "full", component: ShoppingListPage}])]
    }).createComponent(App)
    const router = TestBed.inject(Router)
    router.initialNavigation()
    await fixture.whenStable()
    const component = fixture.debugElement.query(By.directive(ShoppingListPage))
    expect(component).toBeTruthy()
  });
})
