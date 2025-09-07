import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminServiceService } from '../admin-service.service';
import { Customer } from '../customer';
import { LoginService } from '../login.service';
import { Users } from '../users';

@Component({
  selector: 'app-adduser',
  templateUrl: './adduser.component.html',
  styleUrls: ['./adduser.component.scss']
})
export class AdduserComponent implements OnInit {

  constructor(private router:Router,private adminService:AdminServiceService,private loginService:LoginService) { }

  customer:Customer=new Customer();
  user:Users=new Users();
  ngOnInit(): void {
  }
  gotoUsers(){
    this.router.navigate(['users']);
  }
  gotoUsersc(){
    this.loginService.createUser(this.user).subscribe(data=>{
      this.gotoUsers();
    })
  }
  onSubmit(){
    this.customer.noOfTripsBooked=0;
    this.adminService.createCustomer(this.customer).subscribe(data=>{
      this.gotoUsersc();
    });
  }
}
