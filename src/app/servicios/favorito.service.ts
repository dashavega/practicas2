import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FavoritoService {

  private apiUrl = 'http://localhost/api_proyecto/public/favoritos';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token') || '';
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  // Obtener favoritos
  obtenerFavoritos(): Observable<any> {
    return this.http.get(this.apiUrl, { headers: this.getAuthHeaders() });
  }

  // Agregar producto a favoritos
  agregarFavorito(producto: any): Observable<any> {
    const body = { id_producto: producto.id }; // lo que tu backend espera
    return this.http.post(this.apiUrl, body, { headers: this.getAuthHeaders() });
  }

  // Eliminar producto de favoritos
  eliminarFavorito(idProducto: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${idProducto}`, {
      headers: this.getAuthHeaders()
    });
  }
}
