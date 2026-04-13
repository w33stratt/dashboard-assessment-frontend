import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { HttpParamsUtil } from '../utils/http-params.util';
import { Observable } from 'rxjs';

export type ResponseMaster<U extends string, T> = Record<U, T>;

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  private httpParamsUtil: HttpParamsUtil = new HttpParamsUtil;
  private httpClient: HttpClient = inject(HttpClient);

  constructor() { }

  get<T>(url: string, httpParams?: object): Observable<T> {
    if (httpParams) {
      const params: HttpParams = this.httpParamsUtil.generateHttpParams(httpParams as Object);

      return this.httpClient.get<T>(`${url}`, { params: params });
    }

    return this.httpClient.get<T>(`${url}`);
  }

  show<T>(url: string): Observable<T> {

    return this.httpClient.get<T>(`${url}`);
  }

  post<T, U>(url: string, requestBody: U): Observable<T> {
    
    return this.httpClient.post<T>(`${url}`, requestBody);
  }

  put<T, U>(url: string, id: number, requestBody: U): Observable<T> {

    return this.httpClient.put<T>(`${url}/${id}`, requestBody);
  }

  putCustomWithoutId<T, U>(url: string, requestBody: U): Observable<T> {

    return this.httpClient.put<T>(`${url}`, requestBody);
  }

  delete<T>(url: string, id: number): Observable<any> {
    
    return this.httpClient.delete<T>(`${url}/${id}`);
  }
}
