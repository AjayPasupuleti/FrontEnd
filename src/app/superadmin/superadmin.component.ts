import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminServiceService } from '../admin-service.service';
import { Admins } from '../admins';

@Component({
  selector: 'app-superadmin',
  templateUrl: './superadmin.component.html',
  styleUrls: ['./superadmin.component.scss']
})
export class SuperadminComponent implements OnInit {
  admins:Admins[]=[]
  constructor(private adminservice:AdminServiceService,private router:Router) { }

  ngOnInit(): void {
    this.adminservice.getAllAdmins().subscribe(data=>{
      this.admins=data;
    })
  }
  gotoSuperAdmin(){
    this.router.navigate(["/superadmin"]);
  }

  updateAdmin(id:number){
    this.router.navigate(["/updateadmin",id]);
  }
  deleteAdmin(id:number){
    this.adminservice.deleteAdmin(id).subscribe(data=>{
      this.gotoSuperAdmin();
    })
  }
}
