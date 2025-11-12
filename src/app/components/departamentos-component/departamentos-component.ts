import { Component, OnInit } from '@angular/core';
import { DepartamentosService } from '../../services/departamentos.service';
import { Departamento } from '../../models/Departamento';

@Component({
  selector: 'app-departamentos',
  standalone: false,
  templateUrl: './departamentos-component.html',
  styleUrl: './departamentos-component.css',
})
export class DepartamentosComponent implements OnInit {
  public departamentos!: Array<Departamento>;

  constructor(private _service: DepartamentosService) { }

  ngOnInit(): void {
    this.loadDepartamentos();
  }

  loadDepartamentos(): void {
    this._service.getDepartamentos().subscribe((response) => {
      this.departamentos = response;
    });
  }

  deleteDepart(num: number): void {
    this._service.deleteDepartamentoById(num).subscribe((response) => {
      console.log(response);
      this.loadDepartamentos();
    })
  }
}
