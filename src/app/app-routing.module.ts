import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddOnCustomers } from './add-on-customers';
import { AddadminComponent } from './addadmin/addadmin.component';
import { AddoncustomerComponent } from './addoncustomer/addoncustomer.component';
import { AddreviewComponent } from './addreview/addreview.component';
import { AddtripComponent } from './addtrip/addtrip.component';
import { AdduserComponent } from './adduser/adduser.component';
import { AddusercredentialsComponent } from './addusercredentials/addusercredentials.component';
import { AdminComponent } from './admin/admin.component';
import { BookingComponent } from './booking/booking.component';
import { CreatepartnerComponent } from './createpartner/createpartner.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { LoginhomeComponent } from './loginhome/loginhome.component';
import { NotavailableComponent } from './notavailable/notavailable.component';
import { PaymentreceiptComponent } from './paymentreceipt/paymentreceipt.component';
import { PlanYourTripComponent } from './plan-your-trip/plan-your-trip.component';
import { RegisterComponent } from './register/register.component';
import { ReviewsComponent } from './reviews/reviews.component';
import { SuccessComponent } from './success/success.component';
import { SuperadminComponent } from './superadmin/superadmin.component';
import { TripsComponent } from './trips/trips.component';
import { UpdateaddoncustomerComponent } from './updateaddoncustomer/updateaddoncustomer.component';
import { UpdateadminComponent } from './updateadmin/updateadmin.component';
import { UpdatepartnerComponent } from './updatepartner/updatepartner.component';
import { UpdatetripComponent } from './updatetrip/updatetrip.component';
import { UpdateuserComponent } from './updateuser/updateuser.component';
import { UpdateusercredentialsComponent } from './updateusercredentials/updateusercredentials.component';
import { UsercredentialsComponent } from './usercredentials/usercredentials.component';
import { UsersComponent } from './users/users.component';

const routes: Routes = [
  {path:'login',component:LoginComponent},
  {path:'home', component:HomeComponent},
  {path:'register',component:RegisterComponent},
  {path:'notavailable',component:NotavailableComponent},
  {path:'plan-your-trip', component:PlanYourTripComponent},
  {path:'loginhome',component:LoginhomeComponent},
  {path:'admin',component:AdminComponent},
  {path:'booking',component:BookingComponent},
  {path:'success',component:SuccessComponent},
  {path:'createpartner',component:CreatepartnerComponent},
  {path:'updatepartner/:id',component:UpdatepartnerComponent},
  {path:'trips',component:TripsComponent},
  {path:'users',component:UsersComponent},
  {path:'usercredentials',component:UsercredentialsComponent},
  {path:'addtrip',component:AddtripComponent},
  {path:'updatetrip/:id',component:UpdatetripComponent},
  {path:'adduser',component:AdduserComponent},
  {path:'updateuser/:id',component:UpdateuserComponent},
  {path:'updateusercredentials/:id',component:UpdateusercredentialsComponent},
  {path:'addusercredentials',component:AddusercredentialsComponent},
  {path:'addoncustomer',component:AddoncustomerComponent},
  {path:'paymentreceipt',component:PaymentreceiptComponent},
  {path:'superadmin',component:SuperadminComponent},
  {path:'addadmin',component:AddadminComponent},
  {path:'updateadmin/:id',component:UpdateadminComponent},
  {path:'updateaddoncustomer/:id',component:UpdateaddoncustomerComponent},
  {path:'review/:id',component:ReviewsComponent},
  {path:'addreview',component:AddreviewComponent},
  {path:'',component:HomeComponent,pathMatch:'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
