import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Series {
private http = inject(HttpClient);
  private url = 'https://peticiones.online/api/series';

  // GET: Obtener series
  getAll(): Observable<any> {
    return this.http.get<any>(this.url);
  }

  // POST: Crear serie
  create(seriesData: any): Observable<any> {
    return this.http.post<any>(this.url, seriesData);
  }
}
