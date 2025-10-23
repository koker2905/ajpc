import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { RouterOutlet } from '@angular/router';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto } from '../../../models/producto';
import { PropertyService } from '../../services/producto.service';
import { NgSelectModule } from '@ng-select/ng-select';


@Component({
  selector: 'app-home',
  imports: [RouterOutlet, CommonModule,FormsModule, NgSelectModule,RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'] // Corregido a 'styleUrls' (con 's')
})
export class HomeComponent implements AfterViewInit {
  properties: Producto[] = [];

  randomProperties: Producto[] = [];

  showScrollUp: boolean = false;
  selectedFilter: string = 'venta';

  accion: string = '';
  propertyType: string = '';  // Tipo de propiedad seleccionado
  city: string = '';    // Ciudad seleccionada
  sector: string = '';     // Sector seleccionado
  estado: string = 'En Venta'; 
  codigo: string = '';   

  cities: string[] = [];
  sectors: string[] = [];

  imagenes: string[] = [
    'assets/ambu/Ambu1.png',
    'assets/ambu/Ambu2.png',
    'assets/ambu/Ambu3.png',
    'assets/ambu/Ambu4.png',
    'assets/ambu/Ambu5.png'
  ];

  allVideos: string[] = [
    '/assets/videos/1.mp4',
    '/assets/videos/2.mp4',
    '/assets/videos/3.mp4',
    '/assets/videos/4.mp4',
    '/assets/videos/5.mp4',
    '/assets/videos/6.mp4',
    '/assets/videos/7.mp4',
    '/assets/videos/8.mp4',
    '/assets/videos/9.mp4',
    '/assets/videos/10.mp4',
    '/assets/videos/11.mp4',
    '/assets/videos/12.mp4',
    '/assets/videos/13.mp4',
    '/assets/videos/14.mp4',
    '/assets/videos/15.mp4',
    '/assets/videos/16.mp4',
    '/assets/videos/17.mp4',
    '/assets/videos/18.mp4',
    '/assets/videos/19.mp4',
    '/assets/videos/20.mp4',
    '/assets/videos/21.mp4',
    '/assets/videos/22.mp4',
    '/assets/videos/23.mp4',
    '/assets/videos/24.mp4',
  ];

  visibleVideos: string[] = [];
  currentIndex = 0;
  selectedVideo = this.allVideos[0];

  muted = true;
  imagenActualIndex = 0;
  imagenActual = this.imagenes[0];


  filteredProperties: any[] = []; // Propiedades filtradas
  imageRotationIntervals: { [key: string]: any } = {};

  @ViewChild('videoPlayer') videoPlayer!: ElementRef<HTMLVideoElement>;

  constructor(private propertyService: PropertyService, private router: Router) {} // Inyectando el router
  
  ngOnInit(): void {

    this.updateVisibleVideos();
    setInterval(() => {
      this.nextBatch();
    }, 4000);

    setInterval(() => {
      this.imagenActualIndex = (this.imagenActualIndex + 1) % this.imagenes.length;
      this.imagenActual = this.imagenes[this.imagenActualIndex];
    }, 3000); // cambia cada 3 segundos
  


  //   this.propertyService.getProducto().subscribe(properties => {
  //     // Filtramos solo propiedades que tienen al menos una imagen en Firestore
  //     const propiedadesConImagenes = properties
  //       .filter(p => Array.isArray(p.imagenes) && p.imagenes.length > 0)
  //       .map(p => ({
  //         ...p,
  //         imagenActualIndex: 0
  //       }));
  
  //     // Seleccionamos 9 aleatorias
  //     this.randomProperties = this.getRandomProperties(propiedadesConImagenes, 9);
  //   }, error => {
  //     console.error('Error al obtener propiedades:', error);
  //   });

  //   this.propertyService.getProducto().subscribe((data) => {
  //     this.properties = data.map(p => ({
  //       ...p,
  //       TipoPropiedad: p.TipoPropiedad?.toUpperCase().trim() || '',
  //       CIUDAD: p.CIUDAD?.toUpperCase().trim() || '',
  //       Direccion_Sector: this.limpiarTextoSector(p.Direccion_Sector || ''),
  //     }));
    
  //     this.cities = Array.from(new Set(this.properties.map(p => p.CIUDAD))).filter(c => !!c);
    
  //     if (this.city) {
  //       this.updateSectors();
  //     }

  //   });
   }
  

  
  updateVisibleVideos() {
    this.visibleVideos = this.allVideos.slice(this.currentIndex, this.currentIndex + 3);
  }

  nextBatch() {
    this.currentIndex += 5;
    if (this.currentIndex >= this.allVideos.length) {
      this.currentIndex = 0; // reinicia el carrusel
    }
    this.updateVisibleVideos();
  }

  selectVideo(video: string) {
    this.selectedVideo = video;
  }

  
toggleMute() {
  this.muted = !this.muted;
}

  onVideoEnded() {
    const currentIndex = this.allVideos.indexOf(this.selectedVideo);
    const nextIndex = (currentIndex + 1) % this.allVideos.length;
    this.selectedVideo = this.allVideos[nextIndex];
  }
  
  limpiarTextoSector(texto: string): string {
    return texto
      .toLowerCase()
      .replace(/\b(av\.?|avenida|sector|calle|c\.|cdla\.|urb\.?)\b/g, '')
      .replace(/[.,]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toUpperCase();
  }
  

  goToCatalogo(): void {
    this.router.navigateByUrl('/catalogo');
  }

  // Método para hacer scroll hacia una sección
  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Método para hacer scroll hacia arriba
  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  ngAfterViewInit() {
    this.observeSection();

    if (this.videoPlayer && this.videoPlayer.nativeElement) {
      this.videoPlayer.nativeElement.muted = true;
      this.videoPlayer.nativeElement.volume = 0;
    }
  }

  // Usamos IntersectionObserver para cambiar la dirección de la flecha cuando pasamos de la sección
  observeSection() {
    const section1 = document.getElementById('seccion-1');
    if (section1) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          console.log('IntersectionObserver entry:', entry); // Verificamos las entradas

          // Si la sección 1 está completamente visible, mostramos la flecha hacia abajo
          if (entry.isIntersecting) {
            console.log('Sección 1 visible: Flecha hacia abajo'); // Depuración
            this.showScrollUp = false;
          } else {
            console.log('Sección 1 no visible: Flecha hacia arriba'); // Depuración
            this.showScrollUp = true;
          }
        });
      }, { threshold: 1.0 });  // 1.0 significa que la sección debe estar completamente visible

      // Observar la sección
      observer.observe(section1);
    }
  }


// Función para obtener propiedades aleatorias sin repeticiones
getRandomProperties(properties: any[], num: number): any[] {
  return this.shuffle(properties).slice(0, num);
}

// Función para mezclar el arreglo (algoritmo Fisher-Yates)
shuffle(array: any[]): any[] {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

   // Función para actualizar los sectores según la ciudad
  //  updateSectors() {
  //   const sectoresUnicos = this.properties
  //     .filter(p => p.CIUDAD === this.city.toUpperCase().trim())
  //     .map(p => p.Direccion_Sector)
  //     .filter((s, i, arr) => !!s && arr.indexOf(s) === i); // elimina duplicados exactos
  
  //   this.sectors = sectoresUnicos;
  // }

    // Función que se llama cuando se cambia la ciudad
    // onCityChange(city: string) {
    //   this.city = city;
    //   this.updateSectors();  // Actualiza los sectores cuando cambia la ciudad
    // }
    // onSectorChange(sector: string) {
    //   this.sector = sector;
    // }

      // Crear el enlace de WhatsApp con la información de la propiedad

  // createWhatsappLink(property: Producto): string {

  //   const message = `¡Hola! Me interesa la propiedad en ${property.TipoPropiedad} con el codigo${property.IPD}. Ubicada en el sector: ${property.Direccion_Sector}. `;
  //   return `https://wa.me/${+593998683511}?text=${encodeURIComponent(message)}`;
  // }


    // Función de búsqueda basada en los filtros seleccionados
    searchProperties(): void {
    
      this.router.navigate(['/productos'], {
      //   queryParams: {
      //     propertyType: this.propertyType || '',
      //     city: this.city || '',
      //     sector: this.sector || '',
      //     estado: this.estado || ''
      //   }
       });
    }

    searchPorCodigo(): void {
    
      this.router.navigate(['/catalogo'], {
        queryParams: {
          codigo: this.codigo || ''
        }
      });
    }
    
}
