import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Observable, Subject } from 'rxjs';

@Component({
  selector: 'app-observables',
  imports: [MatButtonModule],
  templateUrl: './observables.html',
  styleUrl: './observables.scss',
})
export class Observables {
  coldLog: string[] = [];
  hotLog: string[] = [];

  coldObservable = new Observable<number>(subscriber => {
    const rnd = Math.floor(Math.random() * 200) + 1;
    subscriber.next(rnd);
  });

  subscribeCold() {
    this.coldObservable.subscribe(valor => {
      this.coldLog.push(`Inscrição nº ${this.coldLog.length + 1} recebeu: ${valor}`);
    });
  }

  randomNumber = Math.floor(Math.random() * 200) + 1;
  hotObservable = new Observable<number>(subscriber => {
    subscriber.next(this.randomNumber);
  });

  subscribeHot() {
    this.hotObservable.subscribe(valor => {
      this.hotLog.push(`Inscrição nº ${this.hotLog.length + 1} recebeu: ${valor}`);
    });
  }

  hotSubject = new Subject<number>();

  inscritoAAtivo = false;
  inscritoBAtivo = false;
  logInscritoA: string[] = [];
  logInscritoB: string[] = [];

  entrarInscritoA() {
    this.inscritoAAtivo = true;
    this.hotSubject.subscribe(valor => {
      this.logInscritoA.push(`Recebeu: ${valor}`);
    });
  }

  entrarInscritoB() {
    this.inscritoBAtivo = true;
    this.hotSubject.subscribe(valor => {
      this.logInscritoB.push(`Recebeu: ${valor}`);
    });
  }

  emitSubject() {
    const rnd = Math.floor(Math.random() * 200) + 1;
    this.hotSubject.next(rnd);
  }
}
