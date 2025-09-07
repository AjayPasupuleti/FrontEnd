import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminServiceService } from '../admin-service.service';
import { Customer } from '../customer';

@Component({
  selector: 'app-updateuser',
  templateUrl: './updateuser.component.html',
  styleUrls: ['./updateuser.component.scss']
})
export class UpdateuserComponent implements OnInit {

  constructor(private router:Router,private adminService:AdminServiceService,private route:ActivatedRoute) { }
  customer:Customer=new Customer();
  id:number=0;
   ngOnInit(): void {
     this.id=this.route.snapshot.params['id'];
     this.adminService.getCustomerById(this.id).subscribe(data=>{
     this.customer=data
    });
   }
   gotousers(){
     this.router.navigate(['users']);
   }
   updateTrip(){
     this.adminService.updateCustomer(this.id,this.customer).subscribe(data=>{
       this.gotousers();
     })
   }
}
