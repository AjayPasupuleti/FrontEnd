import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminServiceService } from '../admin-service.service';
import { Partner } from '../partner';

@Component({
  selector: 'app-updatepartner',
  templateUrl: './updatepartner.component.html',
  styleUrls: ['./updatepartner.component.scss']
})
export class UpdatepartnerComponent implements OnInit {

  partner:Partner=new Partner();
  
  constructor(private adminservice:AdminServiceService,private router:Router,private route:ActivatedRoute) { }

  id:number=0;
  ngOnInit(): void {
    this.id=this.route.snapshot.params['id'];
   this.adminservice.getPartnerById(this.id).subscribe(data=>{
    this.partner=data
   });
  }
  
  goToEmployeeList(){
    this.router.navigate(["/admin"]);
  }

  OnSubmit(){
    this.adminservice.updatePartner(this.id,this.partner).subscribe(data=>{
      this.goToEmployeeList();
    });
  }
}
