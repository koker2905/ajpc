import { Injectable, inject , NgZone} from '@angular/core';
import { Firestore, collection, collectionData, deleteDoc, doc, docData, updateDoc} from '@angular/fire/firestore';
import { Storage, ref, listAll, getDownloadURL } from '@angular/fire/storage';
import { addDoc } from 'firebase/firestore';
import { Observable, from, map, switchMap } from 'rxjs';
import { query, where, getDocs } from 'firebase/firestore';
import { Producto } from '../../models/producto';


@Injectable({ providedIn: 'root' })
export class PropertyService {
  private firestore = inject(Firestore);
  private storage = inject(Storage);
  private ngZone = inject(NgZone);  // 👈 inyectamos NgZone
  

  getProducto(): Observable<Producto[]> {
    const productoRef = collection(this.firestore, 'Productos');
    return collectionData(productoRef, { idField: 'id' }) as Observable<Producto[]>;
  }

  getImagenesProductoRef(folderPath: string): Observable<string[]> {
    if (!folderPath) return from([[]]);
    const folderRef = ref(this.storage, folderPath);

    return from(listAll(folderRef)).pipe(
      switchMap(result => {
        const item = result.items[0];
        return item
          ? from(getDownloadURL(item)).pipe(map(url => [url]))
          : from([[]]);
      })
    );
  }


  getProductoRefPorId(id: string) {
    const docRef = doc(this.firestore, 'Producto', id);
    return docData(docRef) as Observable<Producto>;
  }
  
  actualizarProducto(id: string, data: any) {
    const docRef = doc(this.firestore, 'Producto', id);
    return updateDoc(docRef, data);
  }  

  eliminarProducto(id: string) {
    // si usas Firestore
    return deleteDoc(doc(this.firestore, 'Producto', id));
  }


  actualizarImagenesProducto(id: string, nuevasImagenes: string[]) {
    const docRef = doc(this.firestore, 'Producto', id);
    return updateDoc(docRef, {
      imagenes: nuevasImagenes
    });
  }

  verificarCodigoExiste(codigo: string): Promise<boolean> {
    const codigoNormalizado = codigo.trim().toLowerCase();
    const propiedadesRef = collection(this.firestore, 'Producto');
    const consulta = query(propiedadesRef, where('IPD', '==', codigoNormalizado));
    return getDocs(consulta).then(snapshot => !snapshot.empty);
  }

  crearProducto(producto: Producto): Promise<void> {
    const propiedadesRef = collection(this.firestore, 'Producto');
  
    return addDoc(propiedadesRef, {
      ...producto,
      ImagenFolder: `imagenes_producto/${producto.id}` // puedes cambiar esto si prefieres usar el ID generado
    }).then(() => {});
  }
  


  
  
}
