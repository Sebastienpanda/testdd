import {beforeEach, describe, expect} from 'vitest';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {ShoppingListPage} from './shopping-list-page';
import {By} from '@angular/platform-browser';

describe('ShoppingListPage', () => {
  let fixture: ComponentFixture<ShoppingListPage>
  let pageModel: PageModel

  beforeEach(async () => {
    fixture = TestBed.createComponent(ShoppingListPage)
    pageModel = new PageModel(fixture)
    await fixture.whenStable()
  })


  it('should display empty message when no article', () => {
    const compiled = fixture.nativeElement.querySelector('[datatest-id=empty-message]')
    expect(compiled.textContent).toMatch("Aucun article")
  });

  it('should add an article after article submission', async () => {
    // GIVEN
    await pageModel.setProductName("Lait")

    // WHEN
    await pageModel.submit()

    // THEN
    const compiled = fixture.nativeElement.querySelector('[datatest-id=product-items]')
    expect(compiled.textContent).toMatch("Lait")
  });
})


class PageModel {
  constructor(readonly fixture: ComponentFixture<ShoppingListPage>) {
  }

  async setProductName(name: string) {
    const productNameInput = this.fixture.debugElement.query(By.css('input[name=name]'));
    productNameInput.nativeElement.value = name;
    productNameInput.triggerEventHandler("input", {
      target: productNameInput.nativeElement
    })
    await this.fixture.whenStable()
  }

  async submit() {
    this.fixture.debugElement.query(By.css("button[type=submit]")).nativeElement.click()
    await this.fixture.whenStable()
  }
}
