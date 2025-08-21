import { Component, Input } from '@angular/core';
import { NgFor, NgClass, DatePipe } from '@angular/common';
import { PastEventDirective } from '../directive/past-event';
import { Event } from '../models/event.model';


@Component({
  selector: 'app-list',
  standalone: true,
  templateUrl: './list.html',
  styleUrls: ['./list.scss'],
  imports: [PastEventDirective, NgFor, NgClass, DatePipe,]
})
export class List {
  @Input() events: Event[] = [];

  getLocationClass(location: string): string {
    switch (location) {
      case 'Kyiv': return 'kyiv';
      case 'Lviv': return 'lviv';
      case 'Odessa': return 'Odessa';
      default: return '';
    }
  }
}
