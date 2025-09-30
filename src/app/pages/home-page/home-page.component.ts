import { signal } from '@angular/core';
import {
  afterEveryRender,
  afterNextRender,
  Component,
  effect,
  OnChanges,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { TitleComponent } from '../../components/navbar/title/title.component';

const log = (...messages: string[]) =>
  console.log(
    `${messages[0]} %c ${messages.slice(1).join(' ')}`,
    'color: #fce30aff; font-weight: bold;'
  );

@Component({
  selector: 'app-home-page',
  imports: [TitleComponent],
  templateUrl: './home-page.component.html',
})
export class HomePageComponent implements OnInit, OnChanges, OnDestroy {

  public traditionalProperty: string = 'Initial Value';
  public signalProperty = signal('Initial Signal Value');

  constructor() {
    log('HomePageComponent constructor');
    // setTimeout(() => {
    //   this.signalProperty.set('Updated Value');
    //   console.log('traditionalProperty updated to:', this.traditionalProperty);
    // }, 3000);
  }

  changeTraditionalProperty() {
    this.traditionalProperty = 'Changed Value ' + Math.random().toString().slice(2, 4);
  }

  changeSignalProperty() {
    this.signalProperty.set('Changed Signal Value ' + Math.random().toString().slice(2, 4));
  }

  basicEffect = effect( (onCleanup) => {
    log('basicEffect', 'Ejecutado en la creación del efecto y cada vez que una señal reactiva utilizada dentro del efecto cambia.');

    onCleanup(() => {
      log('basicEffect', 'Ejecutado durante la limpieza del efecto.');
    });
  });

  ngOnChanges() {
    log('ngOnChanges', 'Ejecutado cuando una propiedad enlazada a datos cambia.');
  }

  ngOnInit() {
    log('ngOnInit', 'Ejecutado una vez que el componente ha sido inicializado.');
  }

  ngDoCheck() {
    log('ngDoCheck', 'Ejecutado durante cada ciclo de detección de cambios.');
  }

  ngAfterContentInit() {
    log(
      'ngAfterContentInit',
      'Ejecutado una vez que el contenido proyectado ha sido inicializado.'
    );
  }

  ngAfterContentChecked() {
    log(
      'ngAfterContentChecked',
      'Ejecutado después de que el contenido proyectado ha sido verificado.'
    );
  }

  ngAfterViewInit() {
    log('ngAfterViewInit', 'Ejecutado una vez que la vista del componente ha sido inicializada.');
  }

  ngAfterViewChecked() {
    log(
      'ngAfterViewChecked',
      'Ejecutado después de que la vista del componente ha sido verificada.'
    );
  }

  ngOnDestroy() {
    log('ngOnDestroy', 'Ejecutado justo antes de que el componente sea destruido.');
  }

  afterNextRenderEffect = afterNextRender(() => {
    log('afterNextRender', 'Ejecutado después del próximo renderizado.');
  });

  afterEveryRender = afterEveryRender(() => {
    log('afterEveryRender', 'Ejecutado después de cada renderizado.');
  });
}
