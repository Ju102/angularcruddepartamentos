import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { DepartamentosService } from '../../services/departamentos.service';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Departamento } from '../../models/Departamento';

@Component({
  selector: 'app-edit-component',
  standalone: false,
  templateUrl: './edit-component.html',
  styleUrl: './edit-component.css',
})
export class EditComponent implements OnInit {

  public departamento!: Departamento;
  public id!: number;

  @ViewChild('cajanumero') cajaNumero!: ElementRef;
  @ViewChild('cajanombre') cajaNombre!: ElementRef;
  @ViewChild('cajalocalidad') cajaLocalidad!: ElementRef;

  constructor(private _service: DepartamentosService, private _activeRoute: ActivatedRoute, private _router: Router) { }

  ngOnInit(): void {
    this._activeRoute.params.subscribe((params: Params) => {
      this.id = parseInt(params['numero']);
    });

    this._service.getDepartamentoById(this.id).subscribe((response) => {
      this.departamento = response;
      this.cajaNumero.nativeElement.value = this.departamento.numero;
      this.cajaNombre.nativeElement.value = this.departamento.nombre;
      this.cajaLocalidad.nativeElement.value = this.departamento.localidad;
    });

  }

  actualizarDepartamento(): void {
    let numero = parseInt(this.cajaNumero.nativeElement.value);
    let nombre = this.cajaNombre.nativeElement.value;
    let localidad = this.cajaLocalidad.nativeElement.value;

    let editDepart = new Departamento(numero,nombre,localidad);

    this._service.updateDepartamento(editDepart).subscribe((response) => {
      console.log(response);
      this._router.navigate(['/']);
    })
  }
}
