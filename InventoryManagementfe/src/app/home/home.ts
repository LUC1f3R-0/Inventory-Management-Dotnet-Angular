import { Component } from '@angular/core';
import { environment } from '../../environments/environment';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  showMessage = false;
}
console.log(environment.apiUrl);
console.log(environment);