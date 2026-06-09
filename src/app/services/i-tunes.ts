import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({
  providedIn: 'root',
})
export class ITunes {

  apiURL = 'https://itunes.apple.com/search';
  
  constructor(private httpClient: HttpClient){}

  getMusic(term: string, type: string): Observable<any> {
  const url = `${this.apiURL}?term=${encodeURIComponent(term)}&entity=${type}&limit=25`;
  return this.httpClient.get<any>(url);
}
}
