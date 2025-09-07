import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Admins } from './admins';
import { Customer } from './customer';
import { Partner } from './partner';
import { Trip } from './trip';

@Injectable()
export class AdminServiceService {

  constructor(private httpClient:HttpClient) { }

  private baseURL="http://localhost:6681/api/v1/Partners";
  private baseURLC="http://localhost:6681/api/v1/Customers";
  private baseURLTO="http://localhost:6681/api/v1/TripsOnly";
  private baseURLCO="http://localhost:6681/api/v1/CustomersOnly";
  private baseURLT="http://localhost:6681/api/v1/Trips";
  private baseURLA="http://localhost:6681/api/v1/Admins";


  //Partner_Services
  getAllPartners():Observable<Partner[]>{
    return this.httpClient.get<Partner[]>(`${this.baseURL}`);
  }
  
  createPartner(partner:Partner):Observable<Object>{
    return this.httpClient.post<Partner>(`${this.baseURL}`,partner);
  }
  getPartnerById(id:number):Observable<Partner>{
    return this.httpClient.get<Partner>(`${this.baseURL}/${id}`);
  }

  updatePartner(id:number,partner:Partner){
    return this.httpClient.put<Partner>(`${this.baseURL}/${id}`,partner);
  }

  deletePartner(id:number){
    return this.httpClient.delete<Partner>(`${this.baseURL}/${id}`);
  }

  //Customer_Services
  createCustomer(customer:Customer):Observable<Object>{
    return this.httpClient.post<Customer>(`${this.baseURLC}`,customer)
  }
  getAllCustomers():Observable<Customer[]>{
    return this.httpClient.get<Customer[]>(`${this.baseURLC}`);
  }
  getCustomerById(id:number):Observable<Customer>{
    return this.httpClient.get<Customer>(`${this.baseURLC}/${id}`);
  }

  updateCustomer(id:number,customer:Customer){
    return this.httpClient.put<Customer>(`${this.baseURLC}/${id}`,customer);
  }

  deleteCustomer(id:number){
    return this.httpClient.delete<Customer>(`${this.baseURLC}/${id}`);
  }
  udateCustomerOnly(id:number,customer:Customer){
    return this.httpClient.put<Customer>(`${this.baseURLCO}/${id}`,customer)
  }

  //Trip_Services
  createTrip(trip:Trip):Observable<Object>{
    return this.httpClient.post<Trip>(`${this.baseURLT}`,trip);
  }
  getAllTrips():Observable<Trip[]>{
    return this.httpClient.get<Trip[]>(`${this.baseURLT}`);
  }
  getTripById(id:number):Observable<Trip>{
    return this.httpClient.get<Trip>(`${this.baseURLT}/${id}`);
  }

  updateTrip(id:number,trip:Trip){
    return this.httpClient.put<Trip>(`${this.baseURLT}/${id}`,trip);
  }
  udateTripOnly(id:number,trip:Trip){
    return this.httpClient.put<Trip>(`${this.baseURLTO}/${id}`,trip)
  }

  deleteTrip(id:number){
    return this.httpClient.delete<Trip>(`${this.baseURLT}/${id}`);
  }

  //Admin_Services
  createAdmin(admin:Admins):Observable<Object>{
    return this.httpClient.post<Admins>(`${this.baseURLA}`,admin)
  }
  getAllAdmins():Observable<Admins[]>{
    return this.httpClient.get<Admins[]>(`${this.baseURLA}`);
  }
  getAdminById(id:number):Observable<Admins>{
    return this.httpClient.get<Admins>(`${this.baseURLA}/${id}`);
  }

  updateAdmin(id:number,admin:Admins){
    return this.httpClient.put<Admins>(`${this.baseURLA}/${id}`,admin);
  }

  deleteAdmin(id:number){
    return this.httpClient.delete<Admins>(`${this.baseURLA}/${id}`);
  }
}
