import { Component, ElementRef, ViewChild } from '@angular/core';
import { DepartamentosService } from '../../services/departamentos.service';
import { Departamento } from '../../models/Departamento';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create',
  standalone: false,
  templateUrl: './create-component.html',
  styleUrl: './create-component.css',
})
export class CreateComponent {

  @ViewChild('cajanumero') cajaNumero!: ElementRef;
  @ViewChild('cajanombre') cajaNombre!: ElementRef;
  @ViewChild('cajalocalidad') cajaLocalidad!: ElementRef;

  constructor(
    private _service: DepartamentosService,
    private _router: Router,
  ) { }

  createDepartamento(): void {
    let departamento: Departamento = {
      numero: parseInt(this.cajaNumero.nativeElement.value),
      nombre: this.cajaNombre.nativeElement.value,
      localidad: this.cajaLocalidad.nativeElement.value,
    }

    // let departamento = new Departamento(parseInt(this.cajaNumero.nativeElement.value), this.cajaNombre.nativeElement.value, this.cajaLocalidad.nativeElement.value);

    this._service.createDepartamento(departamento).subscribe((response) => {
      console.log(response);
      this._router.navigate(["/"]);
    });
  }


}
