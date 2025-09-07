import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Reviews } from '../reviews';
import { TripService } from '../trip.service';

@Component({
  selector: 'app-addreview',
  templateUrl: './addreview.component.html',
  styleUrls: ['./addreview.component.scss']
})
export class AddreviewComponent implements OnInit {

  constructor(private tripservice:TripService,private router:Router) { }

  r:Reviews=new Reviews();
  ngOnInit(): void {
  }

  goToHome(){
    this.router.navigate(["/loginhome"]);
  }
  onSubmit(){
    this.tripservice.createReview(this.r).subscribe(data=>{
      this.goToHome();
    })
  }
}


