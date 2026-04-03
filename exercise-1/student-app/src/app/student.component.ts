import { Component } from '@angular/core';

@Component({
  selector: 'students',
  standalone: true,
  template: '<h2>{{ getTitle() }} | Date: {{ getCurrentDate() }}</h2>'
})
export class StudentComponent {
  title = "My List of Students";

  getTitle() {
    return this.title;
  }

  getCurrentDate() {
    return new Date().toLocaleDateString();
  }

}

