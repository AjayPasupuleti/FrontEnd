import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminServiceService } from '../admin-service.service';
import { Customer } from '../customer';
import { LoginService } from '../login.service';
import { Users } from '../users';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {

  constructor(private router:Router,private adminService:AdminServiceService) { }
  customers:Customer[]=[];
  ngOnInit(): void {
   this.getAllCustomers();
  }
  getAllCustomers(){
    this.adminService.getAllCustomers().subscribe(data=>{
      this.customers=data;
    });
  }
  updateCustomer(id:number){
    this.router.navigate(['updateuser',id]);
  }
  deleteCustomer(id:number){
    this.adminService.deleteCustomer(id).subscribe(data=>{
      this.getAllCustomers();
    });
  }
}
