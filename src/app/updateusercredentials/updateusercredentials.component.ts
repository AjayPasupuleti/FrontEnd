import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminServiceService } from '../admin-service.service';
import { LoginService } from '../login.service';
import { Users } from '../users';

@Component({
  selector: 'app-updateusercredentials',
  templateUrl: './updateusercredentials.component.html',
  styleUrls: ['./updateusercredentials.component.scss']
})
export class UpdateusercredentialsComponent implements OnInit {

  constructor(private router:Router,private loginService:LoginService,private route:ActivatedRoute) { }
  user:Users=new Users();
  id:number=0;
   ngOnInit(): void {
     this.id=this.route.snapshot.params['id'];
     this.loginService.getUserById(this.id).subscribe(data=>{
     this.user=data
    });
   }
   gotoUsercredentials(){
     this.router.navigate(['usercredentials']);
   }
   updateUserCredentials(){
     this.loginService.updateUser(this.id,this.user).subscribe(data=>{
       this.gotoUsercredentials();
     })
   }

}
