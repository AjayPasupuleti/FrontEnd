import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { Trip } from './trip';
import { Users } from './users';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(private user:Users, private router:Router,private httpClient:HttpClient) { }

  private baseURL="http://localhost:6681/api/v1/Users";
  
  //User_Services
  getAllUsers():Observable<Users[]>{
    return this.httpClient.get<Users[]>(`${this.baseURL}`);
  }
  createUser(user:Users):Observable<Object>{
    return this.httpClient.post<Users>(`${this.baseURL}`,user);
  }
  getUserById(id:number):Observable<Users>{
    return this.httpClient.get<Users>(`${this.baseURL}/${id}`);
  }

  updateUser(id:number,user:Users){
    return this.httpClient.put<Users>(`${this.baseURL}/${id}`,user);
  }

  deleteUser(id:number){
    return this.httpClient.delete<Users>(`${this.baseURL}/${id}`);
  }
  messageSource=new BehaviorSubject("Angulardefault message");
  currentMessage=this.messageSource.asObservable();
  
  public changeMessage(message:string){
    this.messageSource.next(message);
  }
}
