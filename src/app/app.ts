import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DataList } from './components/data-list/data-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, DataList],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'angular-http-practice';
}
