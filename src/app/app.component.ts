import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Componente1Component } from "./componente1/componente1.component";
import { Componente2Component } from "./componente2/componente2.component";
import { Componente3Component } from "./componente3/componente3.component";
import { Componente4Component } from "./componente4/componente4.component";
import { Componente5Component } from "./componente5/componente5.component";
import { Componente6Component } from "./componente6/componente6.component";
import { Componente7Component } from "./componente7/componente7.component";
import { Componente8Component } from "./componente8/componente8.component";
import { Componente9Component } from "./componente9/componente9.component";
import { Componente10Component } from "./componente10/componente10.component";
import { Componente11Component } from "./componente11/componente11.component";
import { Componente12Component } from "./componente12/componente12.component";
import { Componente13Component } from "./componente13/componente13.component";
import { Componente14Component } from "./componente14/componente14.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Componente1Component, Componente2Component, Componente3Component, Componente4Component, Componente5Component, Componente6Component, Componente7Component, Componente8Component, Componente9Component, Componente10Component, Componente11Component, Componente12Component, Componente13Component, Componente14Component],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular-basico';
}
