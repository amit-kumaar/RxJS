import { Component, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';


const SNOWMAN_IMAGE = 'icons/snowman image.jpg';
const SUN_IMAGE = 'icons/sun.jpg';

@Component({
  selector: 'app-root',
  imports: [MatCardModule, MatDividerModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('RxJs');
  inputTemperature = 0;
  imageSrc = SUN_IMAGE;
  temperatureSubject$ = new BehaviorSubject<number>(72);

  ngOnInit() {
    this.temperatureSubject$.subscribe((temperature)=>{
      if(temperature < 40){
        this.imageSrc = SNOWMAN_IMAGE;
      }
      else{
        this.imageSrc = SUN_IMAGE;
      }
    })
  }

  setTemperature() {
    this.temperatureSubject$.next(this.inputTemperature);
    
  }

  setInputTemperature(event: Event) {
    const input = (event.target as HTMLInputElement).value;
    this.inputTemperature = parseInt(input);
  }

}
