import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../servicios/product.service';
import { CarritoService } from '../../servicios/carrito.service';
import { FavoritoService } from '../../servicios/favorito.service';
import { Producto } from '../../modelos/producto.model';

declare var bootstrap: any;

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent implements OnInit {

  productos: Producto[] = [];
  favoritos: number[] = []; // IDs de productos marcados como favorito
  cargando = true;
  error = '';

  constructor(
    private productService: ProductService,
    private carritoService: CarritoService,
    private favoritoService: FavoritoService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
    this.cargarFavoritos();
  }

  // ============================================================
  // CARGAR PRODUCTOS
  // ============================================================
  cargarProductos(): void {
    this.productService.obtenerProductos().subscribe({
      next: (res: any) => {
        this.productos = res;
        this.cargando = false;
      },
      error: () => {
        this.error = 'No se pudieron cargar los productos.';
        this.cargando = false;
      }
    });
  }

  // ============================================================
  // CARGAR FAVORITOS DEL BACKEND
  // ============================================================
  cargarFavoritos(): void {
    this.favoritoService.obtenerFavoritos().subscribe({
      next: (res: any) => {
        this.favoritos = res.map((f: any) => f.id_producto);
      },
      error: () => {
        console.warn('No se pudieron cargar los favoritos.');
      }
    });
  }

  // ============================================================
  // CARRITO
  // ============================================================
  agregarAlCarrito(producto: Producto): void {
    this.carritoService.agregarAlCarrito(producto).subscribe({
      next: () => this.mostrarToastCarrito(),
      error: () => console.error('Error al agregar al carrito')
    });
  }

  // ============================================================
  // FAVORITOS
  // ============================================================
  toggleFavorito(producto: Producto): void {
    const id = producto.id;

    // Si ya existe → eliminar
    if (this.favoritos.includes(id)) {
      this.favoritoService.eliminarFavorito(id).subscribe({
        next: () => {
          this.favoritos = this.favoritos.filter(f => f !== id);
          this.mostrarToastFavorito('Producto eliminado de favoritos');
        },
        error: () => alert('No se pudo eliminar de favoritos.')
      });
      return;
    }

    // Si no está → agregar
    this.favoritoService.agregarFavorito(producto).subscribe({
      next: () => {
        this.favoritos.push(id);
        this.mostrarToastFavorito('Producto agregado a favoritos');
      },
      error: () => alert('No se pudo agregar a favoritos.')
    });
  }

  // Saber si un producto está marcado
  esFavorito(producto: Producto): boolean {
    return this.favoritos.includes(producto.id);
  }

  // ============================================================
  // TOASTS
  // ============================================================
  mostrarToastCarrito(): void {
    const toastEl = document.getElementById('toastCarrito');
    if (toastEl) new bootstrap.Toast(toastEl).show();
  }

  mostrarToastFavorito(mensaje: string): void {
    const toastEl = document.getElementById('toastFavorito');

    if (toastEl) {
      const body = toastEl.querySelector('.toast-body');
      if (body) body.textContent = mensaje;

      new bootstrap.Toast(toastEl).show();
    }
  }
}
