import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminServiceService } from '../admin-service.service';
import { Reviews } from '../reviews';
import { Trip } from '../trip';
import { TripService } from '../trip.service';

@Component({
  selector: 'app-trips',
  templateUrl: './trips.component.html',
  styleUrls: ['./trips.component.scss']
})
export class TripsComponent implements OnInit {

  constructor(private router:Router,private adminService:AdminServiceService,private tripservice:TripService) { }
  trips:Trip[]=[];
  review:Reviews[]=[];
  ngOnInit(): void {
    this.getTrips();
  }
  getTrips(){
    this.adminService.getAllTrips().subscribe(data=>{
      this.trips=data
      //console.log(this.trips[this.trips.length-1]);
    });
  }
  updateTrip(id:number){
    this.router.navigate(["updatetrip",id]);
  }

  deleteTrip(id:number){
    this.adminService.deleteTrip(id).subscribe(data=>{
      this.getTrips();
    });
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
       }
    })
  }
}
