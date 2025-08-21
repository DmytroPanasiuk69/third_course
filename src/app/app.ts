import { Component } from '@angular/core';
import { Event } from './models/event.model';
import { List } from './list/list';
import { Details } from './details/details';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [List, Details],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  events: Event[] = [
    { eventName: 'Angular Meetup', location: 'Kyiv', date: new Date('2025-08-15') },
    { eventName: 'React Conference', location: 'Lviv', date: new Date('2025-07-01') },
    { eventName: 'Vue Workshop', location: 'Odessa', date: new Date('2025-09-10') },
    { eventName: 'JS Bootcamp', location: 'Kyiv', date: new Date('2025-06-20') },
  ];
}
