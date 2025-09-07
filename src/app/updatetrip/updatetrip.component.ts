import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminServiceService } from '../admin-service.service';
import { Trip } from '../trip';

@Component({
  selector: 'app-updatetrip',
  templateUrl: './updatetrip.component.html',
  styleUrls: ['./updatetrip.component.scss']
})
export class UpdatetripComponent implements OnInit {

  constructor(private router:Router,private adminService:AdminServiceService,private route:ActivatedRoute) { }
 trip:Trip=new Trip();
 id:number=0;
  ngOnInit(): void {
    this.id=this.route.snapshot.params['id'];
    this.adminService.getTripById(this.id).subscribe(data=>{
    this.trip=data
   });
  }
  gotoTrips(){
    this.router.navigate(['trips']);
  }
  updateTrip(){
    this.adminService.updateTrip(this.id,this.trip).subscribe(data=>{
      this.gotoTrips();
    })
  }
}
