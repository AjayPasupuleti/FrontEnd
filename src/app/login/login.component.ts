import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from '../login.service';
import { Users } from '../users';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  users:Users[]=[];
  constructor(public loginservice:LoginService,private router:Router) { }
  userId:string="";
  password:string="";
  newpassword:string="";
  loginType:string="";
  superAdmin:string="Ajay Pasupuleti";
  sp:string="Ajay@0566";
  ngOnInit(): void {
    this.getAllUsers();
  }
  OnSubmit(){
   
    if(this.userId==this.superAdmin && this.password==this.sp){
      console.log(this.superAdmin,this.sp);
      this.router.navigate(["/superadmin"]);
    }
    for(let user of this.users){
      if(user.userName==this.userId){
        this.newpassword=user.password;
        this.loginType=user.role;
      }
    }
    if(this.newpassword==this.password && this.loginType=="Admin"){
      this.change();
      this.router.navigate(["/admin"]);
    }
    else if(this.newpassword==this.password && this.loginType=="Customer"){
      this.change();
      this.router.navigate(["/loginhome"]);
    }
  }
  getAllUsers(){
    this.loginservice.getAllUsers().subscribe(data=>{
      this.users=data;
    });
  }
  change(){
    this.loginservice.changeMessage(this.userId);
  }
}

