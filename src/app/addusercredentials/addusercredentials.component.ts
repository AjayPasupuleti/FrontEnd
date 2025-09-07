import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminServiceService } from '../admin-service.service';
import { LoginService } from '../login.service';
import { Users } from '../users';

@Component({
  selector: 'app-addusercredentials',
  templateUrl: './addusercredentials.component.html',
  styleUrls: ['./addusercredentials.component.scss']
})
export class AddusercredentialsComponent implements OnInit {

  constructor(private router:Router,private loginservice:LoginService) { }
  
  user:Users=new Users();
  ngOnInit(): void {
  }

  gotoUserCredentials(){
    this.router.navigate(['usercredentials']);
  }
  onSubmit(){
    this.user.role="Customer";
    this.loginservice.createUser(this.user).subscribe(data=>{
      this.gotoUserCredentials();
    })
  }
}
