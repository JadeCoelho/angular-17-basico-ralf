import { Component } from '@angular/core';

@Component({
  selector: 'app-componente3',
  standalone: true,
  imports: [],
  templateUrl: './componente3.component.html',
  styleUrl: './componente3.component.css'
})
export class Componente3Component {

  image: string = 'assets/day.png';

  alterarImg() {
    if(this.image == 'assets/day.png'){
      this.image = 'assets/night.png';
    } else {
      this.image = 'assets/day.png';
    }
}
}
