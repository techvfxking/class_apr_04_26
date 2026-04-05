import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.scss'
})
export class App {
  constructor(private titleService: Title) {
    this.titleService.setTitle("Basic Angular To-Do App");
  }

}
