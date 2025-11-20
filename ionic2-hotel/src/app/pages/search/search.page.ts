import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss']
})
export class SearchPage {
  // formulario por defecto (evita errores de "form not exist")
  form: any = {
    guests: 1,
    priceLower: 3,
    priceUpper: 999,
    from: new Date().toISOString(),
    to: new Date(new Date().getTime() + 24 * 60 * 60 * 1000).toISOString()
  };

  constructor(private router: Router) {}

  // Cuando el usuario busca, navegamos a /results con query params
  search() {
    const q = {
      guests: this.form.guests,
      priceLower: this.form.priceLower,
      priceUpper: this.form.priceUpper,
      from: this.form.from,
      to: this.form.to
    };
    this.router.navigate(['/results'], { queryParams: q });
  }
}
