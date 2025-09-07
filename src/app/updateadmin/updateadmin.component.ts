import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminServiceService } from '../admin-service.service';
import { Admins } from '../admins';

@Component({
  selector: 'app-updateadmin',
  templateUrl: './updateadmin.component.html',
  styleUrls: ['./updateadmin.component.scss']
})
export class UpdateadminComponent implements OnInit {

  constructor(private adminservice:AdminServiceService,private router:Router,private route:ActivatedRoute) { }

  id:number=0;
  admin:Admins=new Admins();
  ngOnInit(): void {
    this.id=this.route.snapshot.params['id'];
    this.adminservice.getAdminById(this.id).subscribe(data=>{
      this.admin=data;
    })
  }

  gotoSuperAdmin(){
    this.router.navigate(["/superadmin"]);
  }
  onSubmit(){
    this.adminservice.updateAdmin(this.id,this.admin).subscribe(data=>{
      this.gotoSuperAdmin();
    })
  }
}
