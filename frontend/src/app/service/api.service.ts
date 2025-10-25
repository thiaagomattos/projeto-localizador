import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  get(): Observable<any> {
    return this.http.get(`${this.baseUrl}/get`);
  }

  postEndereco(endereco: any, editando: boolean): Observable<any> {
    return this.http.post(`${this.baseUrl}/post`,
      { endereco, editando }
    );
  }
  getCep(cep: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/getCep`,
      { params: { cep } }
    );
  }

  delete(id: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/delete`,
      id
    );
  }
}