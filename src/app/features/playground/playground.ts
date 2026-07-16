import { Component } from '@angular/core';
import { MatAnchor } from "@angular/material/button";
import { Observable } from 'rxjs';

@Component({
  selector: 'app-playground',
  imports: [MatAnchor],
  templateUrl: './playground.html',
  styleUrl: './playground.scss',
})
export class Playground {

  // randomNumber = Math.random()

  cold = new Observable(subscriber => {
    subscriber.next('Gabriel');
  })


  send() {
    let randomNumber = Math.random();

    console.log('Random: ', randomNumber);

    this.cold.subscribe({
      next: (res) => {
        console.log('Launched: ', res);
      }
    })
  }
}
