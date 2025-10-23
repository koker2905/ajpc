import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { PropertyService } from '../../services/producto.service';
import { Producto } from '../../../models/producto';

@Component({
  selector: 'app-productos',
  imports:[CommonModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent implements OnInit {
  productos: Producto[] = [];
  videoActivo: string | null = null;

  constructor(
    private propertyService: PropertyService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.propertyService.getProducto().subscribe(data => {
      this.productos = data;
    });
  }

  reproducirVideo(producto: Producto): void {
    this.videoActivo = producto.id || null;
  }

  sanitizarUrl(url: string): SafeResourceUrl {
    const videoId = this.extraerIDYoutube(url);
    const autoplayUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(autoplayUrl);
  }

  private extraerIDYoutube(url: string): string {
    const match = url.match(/[?&]v=([^&]+)/) || url.match(/youtu\.be\/([^?]+)/);
    return match ? match[1] : '';
  }
}
