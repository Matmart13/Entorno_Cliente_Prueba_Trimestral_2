import { Component } from '@angular/core';

@Component({
  selector: 'app-footer', 
  standalone: true,       
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
    modulo: string = 'DWEC';
    curso: string = '2025-2026';
    alumno: string = 'Martín Mancini';
}