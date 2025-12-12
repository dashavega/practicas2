import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FavoritoService } from '../../servicios/favorito.service';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './favoritos.component.html',
  styleUrls: ['./favoritos.component.css']
})
export class FavoritosComponent implements OnInit {

  favoritos: any[] = [];

  constructor(private favoritoService: FavoritoService) {}

  ngOnInit() {
    this.cargarFavoritos();
  }

  cargarFavoritos() {
    this.favoritoService.obtenerFavoritos().subscribe({
      next: (res: any) => {
        this.favoritos = res;
      },
      error: (err) => {
        console.error("Error cargando favoritos:", err);
      }
    });
  }

  eliminarFavorito(id_favorito: number) {
    this.favoritoService.eliminarFavorito(id_favorito).subscribe({
      next: () => {
        this.favoritos = this.favoritos.filter(f => f.id_favorito !== id_favorito);
      },
      error: (err) => console.error("Error al eliminar favorito:", err)
    });
  }

}
