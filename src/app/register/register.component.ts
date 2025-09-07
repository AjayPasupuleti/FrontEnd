import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AdminServiceService } from '../admin-service.service';
import { Customer } from '../customer';
import { LoginService } from '../login.service';
import { Users } from '../users';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {

  customer:Customer=new Customer();
  user:Users=new Users();
  constructor(private router:Router,private adminService:AdminServiceService, private loginService:LoginService) { }

  ngOnInit(): void {
    this.user.role="Customer";
  }
  gotoLogin(){
    this.router.navigate([`/login`]);
  }

  createUser(){
    this.loginService.createUser(this.user).subscribe(data=>{
    })
  }
  OnSubmit(){
    this.createUser();
   this.adminService.createCustomer(this.customer).subscribe(data=>{
    this.gotoLogin();
   });
  }
}
