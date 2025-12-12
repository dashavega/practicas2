import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { CarritoService } from '../../servicios/carrito.service';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    HttpClientModule
  ],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.css']
})
export class CarritoComponent implements OnInit {

  carrito: any[] = [];
  envio: number = 1500;
  total: number = 0;

  constructor(
    public carritoService: CarritoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarCarrito();
  }

  // 🔹 CARGAR CARRITO DESDE LA API
  cargarCarrito(): void {
    this.carritoService.obtenerCarrito().subscribe({
      next: (items: any[]) => {
        console.log("Carrito cargado desde API:", items);
        this.carrito = items || [];
        this.calcularTotal();
      },
      error: (err) => {
        console.error("Error cargando carrito:", err);
        this.carrito = [];
        this.total = 0;
      }
    });
  }

  // 🔹 CALCULAR TOTAL
  calcularTotal(): void {
    this.total = this.carrito.reduce(
      (sum, item) => sum + Number(item.subtotal),
      0
    );
  }

  // 🔹 CAMBIAR CANTIDAD EN EL BACKEND
  cambiarCantidad(idDetalleCarrito: number, event: any): void {
    const nuevaCantidad = Number(event.target.value);

    if (nuevaCantidad < 1) return;

    this.carritoService.actualizarCantidad(idDetalleCarrito, nuevaCantidad)
      .subscribe({
        next: (res: any) => {
          const items = res.carrito ?? res ?? [];
          this.carrito = items;
          this.calcularTotal();
        }
      });
  }

  // 🔹 BOTÓN +
  sumar(item: any) {
    this.cambiarCantidad(
      item.id_detalle_carrito, 
      { target: { value: item.cantidad + 1 } }
    );
  }

  // 🔹 BOTÓN -
  restar(item: any) {
    if (item.cantidad <= 1) return;
    
    this.cambiarCantidad(
      item.id_detalle_carrito, 
      { target: { value: item.cantidad - 1 } }
    );
  }

  // 🔹 ELIMINAR PRODUCTO DEL CARRITO
  eliminar(idDetalleCarrito: number): void {
    this.carritoService.eliminarProducto(idDetalleCarrito)
      .subscribe({
        next: (res: any) => {
          const items = res.carrito ?? res ?? [];
          this.carrito = items;
          this.calcularTotal();
        }
      });
  }

  // 🔹 VACIAR CARRITO COMPLETO
  vaciarCarrito(): void {
    this.carritoService.vaciarCarrito().subscribe({
      next: () => {
        this.carrito = [];
        this.total = 0;
      }
    });
  }

  // 🔹 CONTINUAR COMPRA
  irACompra(): void {
    this.router.navigate(['/compra']);
  }
}
