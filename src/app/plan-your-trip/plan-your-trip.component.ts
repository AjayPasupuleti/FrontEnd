import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminServiceService } from '../admin-service.service';
import { Reviews } from '../reviews';
import { Trip } from '../trip';
import { TripService } from '../trip.service';

@Component({
  selector: 'app-plan-your-trip',
  templateUrl: './plan-your-trip.component.html',
  styleUrls: ['./plan-your-trip.component.scss']
})
export class PlanYourTripComponent implements OnInit {

  constructor(private adminService:AdminServiceService,private router:Router,private tripservice:TripService) { }

  trips:Trip[]=[];
  review:Reviews[]=[];
  ngOnInit(): void {
    this.getTrips();
    this.getAllReviews();
  }
  getTrips(){
    this.adminService.getAllTrips().subscribe(data=>{
      this.trips=data
      console.log(data);
    });
  }
  reviews(id:number){
    this.router.navigate(["/review",id]);
  }
  getAllReviews(){
    this.tripservice.getAllReviews().subscribe(data=>{
      this.review=data;
      for(let t of this.trips){
        let avg:number=0;
        let n:number=0;
       for(let r of this.review){
        if(r.tripId==t.tripId) {
          n=n+1;
          avg+=r.rating;
         }
        }
        t.rating=avg/n;
        if(n==0) t.rating=0;
        this.adminService.updateTrip(t.tripId,t).subscribe(data=>{});
       }
    })
  }
}
