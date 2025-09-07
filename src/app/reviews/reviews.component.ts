import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Reviews } from '../reviews';
import { TripService } from '../trip.service';

@Component({
  selector: 'app-reviews',
  templateUrl: './reviews.component.html',
  styleUrls: ['./reviews.component.scss']
})
export class ReviewsComponent implements OnInit {

  constructor(private tripservice:TripService, private router:Router,private route:ActivatedRoute) { }

  reviews:Reviews[]=[];
  r:Reviews[]=[]
  id:number=0;
  ngOnInit(): void {
    this.id=this.route.snapshot.params['id'];
    this.tripservice.getAllReviews().subscribe(data=>{
      this.reviews=data;
      for(let r1 of this.reviews){
        if(r1.tripId==this.id) this.r.push(r1);
      }
    })
  }
  onClick(){
    this.router.navigate(["/plan-your-trip"])
  }
}
