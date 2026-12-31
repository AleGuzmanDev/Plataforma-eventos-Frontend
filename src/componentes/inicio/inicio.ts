import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
  
})
export class Inicio {

  title = "Plataforma de eventos"

}
