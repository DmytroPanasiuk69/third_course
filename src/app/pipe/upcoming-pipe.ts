import { Pipe, PipeTransform } from '@angular/core';
import { Event } from '../models/event.model';

@Pipe({
  name: 'upcoming',
  standalone: true
})
export class UpcomingPipe implements PipeTransform {
  transform(events: Event[]): Event[] {
    const now = new Date();
    return events.filter(event => event.date >= now);
  }
}
