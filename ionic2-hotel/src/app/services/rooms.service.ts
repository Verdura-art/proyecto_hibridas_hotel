import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API = 'http://localhost:8080/api';

@Injectable({
  providedIn: 'root'
})
export class RoomsService {
  constructor(private http: HttpClient) {}

  searchRooms(payload: any): Observable<any> {
    return this.http.post(API + '/rooms', payload);
  }

  reserveRoom(payload: any): Observable<any> {
    return this.http.post(API + '/rooms/reserve', payload);
  }
}
