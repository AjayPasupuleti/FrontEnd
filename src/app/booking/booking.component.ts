import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AddOnCustomers } from '../add-on-customers';
import { AdminServiceService } from '../admin-service.service';
import { Booking } from '../booking';
import { Customer } from '../customer';
import { LoginService } from '../login.service';
import { Trip } from '../trip';
import { TripService } from '../trip.service';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.scss']
})
export class BookingComponent implements OnInit {

  addOnCustomers:AddOnCustomers[]=[];
  trip:Trip=new Trip();
  Tid:number=0;
  Cid:number=0;
  date=new Date();
  customer:Customer=new Customer();
  message:string="";
  constructor(private router:Router, private tripService:TripService, 
              private adminService:AdminServiceService,public loginservice:LoginService) { }
  booking:Booking=new Booking();
  ngOnInit(): void {
    this.loginservice.currentMessage.subscribe(message=>this.message=message);
    this.getAddOnUsers();
  }

  gotoPayment(){
    this.router.navigate(["/paymentreceipt"]);
  }
  gotoBooking(){
    this.router.navigate(["/booking"]);
  }

  updateTripOnly(id:number){
    this.adminService.udateTripOnly(id,this.trip).subscribe(data=>{});
  }

  getAddOnUsers(){
    this.tripService.getAllAddOnCustomers().subscribe(data=>{
      this.addOnCustomers=data;
      this.booking.noOfTravellers=this.addOnCustomers.length+1;
    })
  }


  deleteAOC(id:number){
    this.tripService.deleteAddOnCustomer(id).subscribe(data=>{
      this.gotoBooking();
    });
  }


  update(id:number){
    this.router.navigate(["updateaddoncustomer",id]);
  }

  
  OnSubmit(){
    this.updateTripOnly(this.Tid);
    this.booking.status="Booked";
    this.tripService.createBooking(this.booking).subscribe(data=>{
      this.gotoPayment();
    });
  }
}
