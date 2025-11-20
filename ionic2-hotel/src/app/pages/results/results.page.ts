import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [IonicModule, CommonModule],
  selector: 'app-results',
  templateUrl: './results.page.html',
  styleUrls: ['./results.page.scss']
})
export class ResultsPage implements OnInit {
  search: any = {};
  rooms: any[] = [];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    // leer query params
    this.route.queryParams.subscribe(params => {
      this.search = params || {};
      // Para desarrollo: generamos resultados de ejemplo según la búsqueda
      this.rooms = this.mockRooms(this.search);
    });
  }

  mockRooms(search: any) {
    // genera 4 resultados simples
    return [
      { id: 1, name: 'Standard Room', guests: 2, price: 20 },
      { id: 2, name: 'Villa', guests: 4, price: 80 },
      { id: 3, name: 'Penthouse', guests: 6, price: 200 },
      { id: 4, name: 'Studio', guests: 2, price: 35 }
    ].filter(r => r.price >= (search.priceLower || 0) && r.price <= (search.priceUpper || 9999));
  }

 openBooking(room: any) {
  this.router.navigate(['/booking'], { 
    queryParams: {
      id: room.id,
      name: room.name,
      price: room.price,
      guests: room.guests,
      ...this.search
    },
    state: { room, search: this.search }
  });
}

}
