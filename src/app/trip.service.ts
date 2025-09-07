import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AddOnCustomers } from './add-on-customers';
import { Booking } from './booking';
import { Customer } from './customer';
import { Reviews } from './reviews';
import { Trip } from './trip';
import { Users } from './users';

@Injectable({
  providedIn: 'root'
})
export class TripService {

  baseURLB="http://localhost:6681/api/v1/Bookings";
  baseURLR="http://localhost:6681/api/v1/Reviews";
  baseURLAOC="http://localhost:6681/api/v1/AddOnCustomers";
  constructor(private httpClient:HttpClient) { }

  
  //Booking_Services
  createBooking(booking:Booking):Observable<Object>{
    return this.httpClient.post<Booking>(`${this.baseURLB}`,booking);
  }

  getAllBookings():Observable<Booking[]>{
    return this.httpClient.get<Booking[]>(`${this.baseURLB}`);
  }
 
  updateBooking(id:number,booking:Booking){
    return this.httpClient.put<Booking>(`${this.baseURLB}/${id}`,booking);
  }

  deleteBooking(id:number){
    return this.httpClient.delete<Booking>(`${this.baseURLB}/${id}`);
  }
  getBookingById(id:number):Observable<Booking>{
    return this.httpClient.get<Booking>(`${this.baseURLB}/${id}`);
  }
  
  //Review_Services
  createReview(review:Reviews):Observable<Object>{
    return this.httpClient.post<Reviews>(`${this.baseURLR}`,review);
  }

  getAllReviews():Observable<Reviews[]>{
    return this.httpClient.get<Reviews[]>(`${this.baseURLR}`);
  }
 
  updateReview(id:number,review:Reviews){
    return this.httpClient.put<Booking>(`${this.baseURLR}/${id}`,review);
  }

  deleteReview(id:number){
    return this.httpClient.delete<Reviews>(`${this.baseURLR}/${id}`);
  }
  getReviewById(id:number):Observable<Reviews>{
    return this.httpClient.get<Reviews>(`${this.baseURLR}/${id}`);
  }

  //Add_On_Customer_Service
  createAddOnCustomer(addOnCustomer:AddOnCustomers):Observable<Object>{
    return this.httpClient.post<AddOnCustomers>(`${this.baseURLAOC}`,addOnCustomer);
  }

  getAllAddOnCustomers():Observable<AddOnCustomers[]>{
    return this.httpClient.get<AddOnCustomers[]>(`${this.baseURLAOC}`);
  }
 
  updateAddOnCustomer(id:number,addOnCustomer:AddOnCustomers){
    return this.httpClient.put<AddOnCustomers>(`${this.baseURLAOC}/${id}`,addOnCustomer);
  }

  deleteAddOnCustomer(id:number){
    return this.httpClient.delete<AddOnCustomers>(`${this.baseURLAOC}/${id}`);
  }
  deleteAllAddOnCustomer(){
    return this.httpClient.delete<AddOnCustomers>(`${this.baseURLAOC}`);
  }
  getAddOnCustomersByID(id:number):Observable<AddOnCustomers>{
    return this.httpClient.get<AddOnCustomers>(`${this.baseURLAOC}/${id}`);
  }
  
}
