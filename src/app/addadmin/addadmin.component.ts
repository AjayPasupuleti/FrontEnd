import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminServiceService } from '../admin-service.service';
import { Admins } from '../admins';

@Component({
  selector: 'app-addadmin',
  templateUrl: './addadmin.component.html',
  styleUrls: ['./addadmin.component.scss']
})
export class AddadminComponent implements OnInit {

  constructor(private adminservice:AdminServiceService,private router:Router) { }

  admin:Admins=new Admins()
  ngOnInit(): void {
  }
  gotosuperAdmin(){
    this.router.navigate(["/superadmin"]);
  }
  onSubmit(){
    this.adminservice.createAdmin(this.admin).subscribe(data=>{
      this.gotosuperAdmin();
    })
  }
}
