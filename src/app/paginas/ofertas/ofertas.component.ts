import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../../servicios/carrito.service';

declare var bootstrap: any;

@Component({
  selector: 'app-ofertas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ofertas.component.html',
  styleUrls: ['./ofertas.component.css']
})
export class OfertasComponent {

  imagenesLibros: string[] = [
    "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800",
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800",
    "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800",
    "https://images.unsplash.com/photo-1526318472351-bc6c3f3c6a67?w=800",
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800"
  ];

  Productos = [
    { id: 1, nombre: "Producto 1", descripcion: "Descripción", precio: 1500, imagen: "", disponibilidad: true },
    { id: 2, nombre: "Producto 2", descripcion: "Otro producto", precio: 2000, imagen: "", disponibilidad: true },
    { id: 3, nombre: "Producto 3", descripcion: "Libro recomendado", precio: 2500, imagen: "", disponibilidad: true }
  ];

  constructor(private carritoService: CarritoService) {}

  // AGREGAR AL CARRITO
  agregar(producto: any) {
    console.log('→ AGREGANDO...', producto);

    this.carritoService.agregarAlCarrito(producto).subscribe({
      next: (res) => {
        console.log('✔ AGREGADO CON ÉXITO', res);
        this.mostrarToastCarrito();
      },
      error: (err) => {
        console.error('❌ ERROR AL AGREGAR', err);
        alert("No se pudo agregar al carrito. ¿Estás logueada?");
      }
    });
  }

  // TOAST
  mostrarToastCarrito() {
    const toastEl = document.getElementById('toastCarrito');
    if (toastEl) new bootstrap.Toast(toastEl).show();
  }
}
