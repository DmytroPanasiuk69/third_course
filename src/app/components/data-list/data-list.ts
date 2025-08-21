import { Component, OnInit} from '@angular/core';
import {Data, Photo} from '../../services/data';
@Component({
  selector: 'app-data-list',
  standalone: true,
  imports: [],
  templateUrl: './data-list.html',
  styleUrl: './data-list.scss'
})
export class DataList implements OnInit {
  photos: Photo[] = [];
  loading = true;
  error = '';
  selectedPhoto : Photo | null = null;
  constructor(private Data: Data) {}
  ngOnInit(): void {
    this.Data.getPhotos().subscribe({
      next: (response) => {
        this.photos = response.slice(0,20);
        this.loading = false;
      },
      error: (err) => {
        this.error ='Помилка завантаження даних';
        this.loading = false;
      }
    });
  }
  showFull(photo: Photo){
    this.selectedPhoto = photo
  }
  closeFull(){
    this.selectedPhoto = null;
  }
}
