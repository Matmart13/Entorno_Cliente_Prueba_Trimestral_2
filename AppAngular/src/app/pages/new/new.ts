import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Series } from '../../services/series';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './new.html'
})
export class New{
  private seriesService = inject(Series);
  private router = inject(Router);

  // Definición del formulario con validaciones
  seriesForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    channel: new FormControl('', [Validators.required]),
    rating: new FormControl('', [Validators.required, Validators.min(0), Validators.max(10)])
  });

  enviar() {
    if (this.seriesForm.valid) {
      this.seriesService.create(this.seriesForm.value).subscribe(response => {
        alert(`Serie creada con éxito. ID devuelto: ${response.id}`); // Mensaje de ID
        this.router.navigate(['/home']); // Redirección automática
      });
    }
  }
}