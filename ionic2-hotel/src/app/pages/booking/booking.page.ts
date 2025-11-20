import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController } from '@ionic/angular';

@Component({
  standalone: true,
  imports: [IonicModule, CommonModule],
  selector: 'app-booking',
  templateUrl: './booking.page.html',
  styleUrls: ['./booking.page.scss']
})
export class BookingPage implements OnInit {
  room: any = null;
  search: any = null;

  constructor(private navCtrl: NavController) {}

  ngOnInit() {
    // Leer datos enviados desde results
    const state = history.state;

    this.room = state['room'] || null;
    this.search = state['search'] || null;
  }

  reserve() {
    if (!this.room) {
      alert("No hay habitación seleccionada.");
      return;
    }

    alert(`Reserva confirmada para: ${this.room.name}`);
    this.navCtrl.navigateBack('/results');
  }
}
