import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminServiceService } from '../admin-service.service';
import { Trip } from '../trip';

@Component({
  selector: 'app-addtrip',
  templateUrl: './addtrip.component.html',
  styleUrls: ['./addtrip.component.scss']
})
export class AddtripComponent implements OnInit {

  constructor(private router:Router,private adminService:AdminServiceService) { }
  trip:Trip=new Trip();
  ngOnInit(): void {
  }
  gotoTrips(){
    this.router.navigate(['trips']);
  }
  onSubmit(){
    this.trip.noOfBookings=0;
    this.trip.rating=0;
    this.adminService.createTrip(this.trip).subscribe(data=>{
      this.gotoTrips();
    });
  }
}
