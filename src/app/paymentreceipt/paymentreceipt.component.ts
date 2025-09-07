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
  selector: 'app-paymentreceipt',
  templateUrl: './paymentreceipt.component.html',
  styleUrls: ['./paymentreceipt.component.scss']
})
export class PaymentreceiptComponent implements OnInit {

  constructor(private adminservice:AdminServiceService,private loginservice:LoginService,
    private tripservice:TripService,private router:Router) { }

  count:number=0;
  bookings:Booking[]=[];
  add:AddOnCustomers[]=[];
  b:Booking=new Booking();
  c:Customer=new Customer();
  t:Trip=new Trip();
  discount:number=0;
  GST_IN:number=12;
  amountPaid=0;
  date=new Date();
  s:string="";
  ngOnInit(): void {
    this.tripservice.getAllBookings().subscribe(data=>{
      this.bookings=data;
      this.count=this.bookings.length;
      console.log(this.bookings);
      this.b=this.bookings[this.count-1];
      console.log(this.b);
      this.getCustomerById(this.b.customerId);
      this.getTripById(this.b.tripId);
      this. getAllAddOnCustomers();
    })
  }
  getCustomerById(id:number){
    this.adminservice.getCustomerById(id).subscribe(data=>{
      this.c=data;
      //this.c.noOfTripsBooked+=1;
      this.adminservice.udateCustomerOnly(this.c.customer_Id,this.c).subscribe(data=>{})
      this.discount+=(this.c.noOfTripsBooked==0)?10:0;
    })
  }
  getTripById(id:number){
    this.adminservice.getTripById(id).subscribe(data=>{
      this.t=data;
      this.discount+=(this.t.totalDistance*40*this.b.noOfTravellers>=50000)?5:0;
      this.amountPaid=this.t.totalDistance*40+(this.t.totalDistance*40)*0.12-(this.t.totalDistance*40)*(this.discount/100);
    })
  }
  getAllAddOnCustomers(){
    this.tripservice.getAllAddOnCustomers().subscribe(data=>{
      this.add=data;
      for(let a of this.add) this.s+=a.name+".  ";
      console.log(this.add,this.s);
    });
    this.tripservice.deleteAllAddOnCustomer().subscribe(data=>{
      console.log(data);
    })
  }
  print(){
    window.print();
  }
  cancel(){
    this.b.status="cancelled";
    this.tripservice.updateBooking(this.b.slNo,this.b).subscribe(data=>{})
    this.router.navigate([`\loginhome`]);
  }
//t.totalDistance*40+(t.totalDistance*40)*0.12-(t.totalDistance*40)*discount
}
