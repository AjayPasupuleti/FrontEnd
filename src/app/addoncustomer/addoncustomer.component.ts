import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AddOnCustomers } from '../add-on-customers';
import { TripService } from '../trip.service';

@Component({
  selector: 'app-addoncustomer',
  templateUrl: './addoncustomer.component.html',
  styleUrls: ['./addoncustomer.component.scss']
})
export class AddoncustomerComponent implements OnInit {

  constructor(private tripService:TripService,private router:Router) { }
  addOnCustomer:AddOnCustomers=new AddOnCustomers();
  ngOnInit(): void {
  }

  gotoBooking(){
    this.router.navigate([`booking`]);
  }
  createAddOnCustomer(){
    this.tripService.createAddOnCustomer(this.addOnCustomer).subscribe(data=>{
      this.gotoBooking();
    })
  }
}
