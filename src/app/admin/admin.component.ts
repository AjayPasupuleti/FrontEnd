import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminServiceService } from '../admin-service.service';
import { Partner } from '../partner';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss'],
})
export class AdminComponent implements OnInit {

  constructor(private adminService:AdminServiceService,private router:Router) { }
  
  partners:Partner[]=[];
  ngOnInit(): void {
    this.getAllPartners();
  }

  getAllPartners(){
    this.adminService.getAllPartners().subscribe(data=>{
      this.partners=data;
    });
  }
  update(id:number){
    this.router.navigate(["updatepartner",id]);
  }
  delete(id:number){
    this.adminService.deletePartner(id).subscribe(data=>{
      this.getAllPartners();
    });
  }
}
