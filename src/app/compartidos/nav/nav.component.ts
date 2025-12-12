import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLinkActive, RouterModule } from '@angular/router';
import { CarritoService } from '../../servicios/carrito.service';
import { AuthService } from '../../servicios/auth.service';

declare var bootstrap: any;

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLinkActive],
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent implements OnInit {

  cantidadProductos: number = 0;
  modoOscuroActivado = false;
  usuario: any = null;

  constructor(
    private carritoService: CarritoService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.usuario = this.authService.getUsuario();

    if (this.authService.isLoggedIn()) {
      this.carritoService.cargarCarrito();
    }

    this.carritoService.carrito$.subscribe({
      next: productos => {
        this.cantidadProductos = productos.reduce(
          (acc, item) => acc + Number(item.cantidad || 1),
          0
        );

        // Cada vez que cambia el carrito → se muestra el toast
        if (productos.length > 0) {
          this.mostrarToast();
        }
      }
    });

    if (this.authService.loginEvent) {
      this.authService.loginEvent.subscribe(() => {
        this.usuario = this.authService.getUsuario();
        this.carritoService.cargarCarrito();
      });
    }

    this.modoOscuroActivado = localStorage.getItem('modoOscuro') === 'true';
    this.aplicarModoOscuro();
  }

  alternarModoOscuro() {
    this.modoOscuroActivado = !this.modoOscuroActivado;
    localStorage.setItem('modoOscuro', String(this.modoOscuroActivado));
    this.aplicarModoOscuro();
  }

  private aplicarModoOscuro() {
    document.body.classList.toggle('dark-mode', this.modoOscuroActivado);
  }

  logout() {
    this.authService.logout();
    this.usuario = null;
    this.cantidadProductos = 0;
  }

  // ---- TOAST ----
  mostrarToast() {
    const toastEl = document.getElementById('toastCarrito');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }
}
