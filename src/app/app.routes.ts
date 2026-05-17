import { Routes } from '@angular/router';
import { ProductsComponent } from './products/products.component';
import { UploadFileComponent } from './upload-file/upload-file.component';

export const routes: Routes = [
  {
    path: '',
    component: ProductsComponent,
  },
  {
    path: 'products',
    component: ProductsComponent,
  },
  {
    path: 'upload-file',
    component: UploadFileComponent,
  }
];
