import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Departamento } from "../models/Departamento";
import { environment } from "../../environments/environment.development";

@Injectable()
export class DepartamentosService {
    constructor(private _http: HttpClient) { }

    /**
     * Method to get departamentos from API
     * @returns Observable<Array<Departamento>>
     */
    getDepartamentos(): Observable<Array<Departamento>> {
        let request = "api/departamentos";
        let url = environment.apiDepartamentos + request;

        console.log("Obteniendo lista de departamentos del servicio...");
        return this._http.get<Array<Departamento>>(url);
    }

    /**
     * Method to create a new departamento
     * @param depart Departamento object to create
     * @returns Observable<any>
     */
    createDepartamento(depart: Departamento): Observable<any> {
        
        // Igual que en JQuery o React
        let json = JSON.stringify(depart);
        // Creamos la cabecera de la peticion
        let header = new HttpHeaders();
        // Indicamos el tipo de objeto enviado en data
        header = header.set("Content-type", "application/json");

        let request = "api/departamentos/";
        let url = environment.apiDepartamentos + request;

        return this._http.post(url, json, { headers: header });
    }
}