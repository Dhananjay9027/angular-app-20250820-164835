import { Component } from '@angular/core';

@Component({
  selector: 'app-simple-page',
  templateUrl: './simple-page.component.html',
  styleUrls: ['./simple-page.component.css']
})
export class SimplePageComponent {
  title = 'Welcome to My Simple Page';
  description = 'This is a basic Angular component demonstrating a simple page layout.';
}