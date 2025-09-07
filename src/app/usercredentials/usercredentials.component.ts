import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from '../login.service';
import { Users } from '../users';

@Component({
  selector: 'app-usercredentials',
  templateUrl: './usercredentials.component.html',
  styleUrls: ['./usercredentials.component.scss']
})
export class UsercredentialsComponent implements OnInit {

  constructor(private router:Router,private loginservice:LoginService) { }
  users:Users[]=[];
  ngOnInit(): void {
   this.getUsers();
  }
  getUsers(){
    this.loginservice.getAllUsers().subscribe(data=>{
      this.users=data;
    });
  }
  updateUserCredentials(id:number){
    this.router.navigate(['updateusercredentials',id]);
  }
  deleteUser(id:number){
    this.loginservice.deleteUser(id).subscribe(data=>{
      this.getUsers();
    })
  }
}
