import {Component, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  imports: [
    FormsModule
  ],
  template: `
    <form (ngSubmit)="submitProduct()">
      <label for="name">Produit</label>
      <input type="text" id="name" name="name" [(ngModel)]="name">
      <button type="submit">Ajouter</button>
    </form>
    <section datatest-id="empty-message">
      <p>Aucun article</p>
    </section>
    <section datatest-id=product-items>
      @for (product of products(); track product) {
        <p>
          {{ product }}
        </p>
      }
    </section>
  `
})
export class ShoppingListPage {
  protected readonly name = signal("")

  protected readonly products = signal<string[]>([])

  protected submitProduct(): void {
    this.products.update((products) => [...products, this.name()])
  }
}
