import { Routes } from '@angular/router';
import { CuteComicsGallery } from './pages/cute-comics-gallery/cute-comics-gallery';
import { Menu } from './components/menu/menu';

export const routes: Routes = [
    {
        path: '',
        component: Menu,
        children: [
            {
                path: '',
                component: CuteComicsGallery,
            }
        ]
    }
];
