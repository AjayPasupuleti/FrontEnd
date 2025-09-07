import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminServiceService } from '../admin-service.service';
import { Partner } from '../partner';

@Component({
  selector: 'app-createpartner',
  templateUrl: './createpartner.component.html',
  styleUrls: ['./createpartner.component.scss']
})
export class CreatepartnerComponent implements OnInit {

  partner:Partner=new Partner();
  constructor(private router:Router,private adminService:AdminServiceService) { }

  ngOnInit(): void {
  }
  goToAdmin(){
    this.router.navigate(["/admin"]);
  }
  OnSubmit(){
    this.adminService.createPartner(this.partner).subscribe(data=>{
      console.log(data);
      this.goToAdmin();
    });
  }
}
