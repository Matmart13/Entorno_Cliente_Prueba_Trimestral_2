import { Component, OnInit, inject } from '@angular/core';
import { Series } from '../../services/series';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <h2>Listado de Series</h2>
    <ul>
      @for (serie of series; track serie._id) {
        <li>
          <strong>{{ serie.title }}</strong> - {{ serie.channel }} ({{ serie.rating }}/10)
        </li>
      }
    </ul>
  `
})
export class HomeComponent implements OnInit {
  series: any[] = [];
  private seriesService = inject(Series);

  ngOnInit() {
    this.seriesService.getAll().subscribe(res => {
      this.series = res.results; // La API devuelve un objeto con la propiedad 'results'
    });
  }
}