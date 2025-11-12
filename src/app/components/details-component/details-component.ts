import { Component, Input } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { OnInit } from '@angular/core';
import { Departamento } from '../../models/Departamento';

@Component({
  selector: 'app-details',
  standalone: false,
  templateUrl: './details-component.html',
  styleUrl: './details-component.css',
})
export class DetailsComponent implements OnInit {

  public departamento!: Departamento;


  constructor(private _activeRoute: ActivatedRoute) { }

  ngOnInit(): void {
    this._activeRoute.params.subscribe((params: Params) => {
      console.log(params['numero']);
      let id = parseInt(params['numero']);
      let nom = params['nombre'];
      let loc = params['localidad'];

      this.departamento = new Departamento(id, nom, loc)
    });
  }

}
