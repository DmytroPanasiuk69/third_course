import { Component, signal } from '@angular/core';
import { RegistrationForm } from './registration-form/registration-form';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RegistrationForm],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
}
