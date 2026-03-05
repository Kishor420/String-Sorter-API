import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SortResponse {
  word: string[];
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);

  sortString(data: string): Observable<SortResponse> {
    return this.http.post<SortResponse>('/api/sort', { data });
  }

  validateEndpoint(url: string, email: string): Observable<unknown> {
    const params = new HttpParams().set('url', url).set('email', email);
    return this.http.get('/api/validate', { params });
  }
}
