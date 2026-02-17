import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  buscaPalabras: string = '';
  continenteSelec: string = '';
  tipoSelec: string = '';
  precioSelec: string = '';

  // Ahi esta los 12 destinos
destinos = [
  { nombre: 'París', pais: 'Francia', continente: 'Europa', tipo: 'Ciudad', precio: 800, imagen: 'imagenes/Paris.jpg' },
  { nombre: 'Tokio', pais: 'Japón', continente: 'Asia', tipo: 'Ciudad', precio: 1200, imagen: 'imagenes/Tokyo.jpg' },
  { nombre: 'Bali', pais: 'Indonesia', continente: 'Asia', tipo: 'Playa', precio: 450, imagen: 'imagenes/Bali.jpg' },
  { nombre: 'Roma', pais: 'Italia', continente: 'Europa', tipo: 'Ciudad', precio: 700, imagen: 'imagenes/Rome.jpg' },
  { nombre: 'Cancún', pais: 'México', continente: 'América', tipo: 'Playa', precio: 900, imagen: 'imagenes/Cancun.jpg' },
  { nombre: 'Alpes Suizos', pais: 'Suiza', continente: 'Europa', tipo: 'Montaña', precio: 1500, imagen: 'imagenes/Alphs.jpg' },
  { nombre: 'Masai Mara', pais: 'Kenia', continente: 'África', tipo: 'Aventura', precio: 1100, imagen: 'imagenes/Masai.jpg' },
  { nombre: 'Nueva York', pais: 'EE.UU.', continente: 'América', tipo: 'Ciudad', precio: 1300, imagen: 'imagenes/Newyork.jpg' },
  { nombre: 'Sídney', pais: 'Australia', continente: 'Oceanía', tipo: 'Ciudad', precio: 1400, imagen: 'imagenes/Sidney.jpg' },
  { nombre: 'Machu Picchu', pais: 'Perú', continente: 'América', tipo: 'Aventura', precio: 600, imagen: 'imagenes/Machu.jpg' },
  { nombre: 'Phuket', pais: 'Tailandia', continente: 'Asia', tipo: 'Playa', precio: 400, imagen: 'imagenes/Puket.jpg' },
  { nombre: 'Patagonia', pais: 'Argentina', continente: 'América', tipo: 'Montaña', precio: 950, imagen: 'imagenes/Patagonia.jpg' }
];

  // Método de filtrado
  getDestinosFiltrados() {
    return this.destinos.filter(d => {
      // Busqueda de texto o pais (Keyword)
      const coincideTexto = d.nombre.toLowerCase().includes(this.buscaPalabras.toLowerCase()) || 
                            d.pais.toLowerCase().includes(this.buscaPalabras.toLowerCase());
      
      // Filtros de Categorias
      const coincideContinente = this.continenteSelec ? d.continente === this.continenteSelec : true;
      const coincideTipo = this.tipoSelec ? d.tipo === this.tipoSelec : true;
      
      // Filtro de precios 
      let coincidePrecio = true;
      if (this.precioSelec === 'bajo') coincidePrecio = d.precio < 500;
      else if (this.precioSelec === 'medio') coincidePrecio = d.precio >= 500 && d.precio <= 1000;
      else if (this.precioSelec === 'alto') coincidePrecio = d.precio > 1000;

      return coincideTexto && coincideContinente && coincideTipo && coincidePrecio;
    });
  }

  // Metodo para reiniciar
  reiniciar() {
    this.buscaPalabras = '';
    this.continenteSelec = '';
    this.tipoSelec = '';
    this.precioSelec = '';
  }
}