import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AddOnCustomers } from '../add-on-customers';
import { LoginService } from '../login.service';
import { TripService } from '../trip.service';

@Component({
  selector: 'app-updateaddoncustomer',
  templateUrl: './updateaddoncustomer.component.html',
  styleUrls: ['./updateaddoncustomer.component.scss']
})
export class UpdateaddoncustomerComponent implements OnInit {
  constructor(private tripservice:TripService,private router:Router,private route:ActivatedRoute) { }

  id:number=0;
  aoc:AddOnCustomers=new AddOnCustomers();
  ngOnInit(): void {
    this.id=this.route.snapshot.params['id'];
    this.tripservice.getAddOnCustomersByID(this.id).subscribe(data=>{
      this.aoc=data;
    })
  }

  gotoBooking(){
    this.router.navigate(["/booking"]);
  }
  onSubmit(){
    this.tripservice.updateAddOnCustomer(this.id,this.aoc).subscribe(data=>{
      this.gotoBooking();
    })
  }
}
