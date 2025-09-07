import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import {MatExpansionModule} from '@angular/material/expansion';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HomeComponent } from './home/home.component';
import { RegisterComponent } from './register/register.component';
import { NotavailableComponent } from './notavailable/notavailable.component';
import { PlanYourTripComponent } from './plan-your-trip/plan-your-trip.component';
import { AdminComponent } from './admin/admin.component';
import { LoginhomeComponent } from './loginhome/loginhome.component';
import { BookingComponent } from './booking/booking.component';
import { SuccessComponent } from './success/success.component';
import { AdminServiceService } from './admin-service.service';
import { HttpClientModule } from '@angular/common/http';
import { Partner } from './partner';
import { CreatepartnerComponent } from './createpartner/createpartner.component';
import { UpdatepartnerComponent } from './updatepartner/updatepartner.component';
import { FormsModule } from '@angular/forms';
import { LoginService } from './login.service';
import { Users } from './users';
import { TripService } from './trip.service';
import { Trip } from './trip';
import { Booking } from './booking';
import { MatPseudoCheckboxModule } from '@angular/material/core';
import { TripsComponent } from './trips/trips.component';
import { UsersComponent } from './users/users.component';
import { UsercredentialsComponent } from './usercredentials/usercredentials.component';
import { AddtripComponent } from './addtrip/addtrip.component';
import { UpdatetripComponent } from './updatetrip/updatetrip.component';
import { AdduserComponent } from './adduser/adduser.component';
import { UpdateuserComponent } from './updateuser/updateuser.component';
import { UpdateusercredentialsComponent } from './updateusercredentials/updateusercredentials.component';
import { AddusercredentialsComponent } from './addusercredentials/addusercredentials.component';
import { AddoncustomerComponent } from './addoncustomer/addoncustomer.component';
import { PaymentreceiptComponent } from './paymentreceipt/paymentreceipt.component';
import { SuperadminComponent } from './superadmin/superadmin.component';
import { AddadminComponent } from './addadmin/addadmin.component';
import { UpdateadminComponent } from './updateadmin/updateadmin.component';
import { UpdateaddoncustomerComponent } from './updateaddoncustomer/updateaddoncustomer.component';
import { ReviewsComponent } from './reviews/reviews.component';
import { AddreviewComponent } from './addreview/addreview.component';


@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    HomeComponent,
    RegisterComponent,
    NotavailableComponent,
    PlanYourTripComponent,
    AdminComponent,
    LoginhomeComponent,
    BookingComponent,
    SuccessComponent,
    CreatepartnerComponent,
    UpdatepartnerComponent,
    TripsComponent,
    UsersComponent,
    UsercredentialsComponent,
    AddtripComponent,
    UpdatetripComponent,
    AdduserComponent,
    UpdateuserComponent,
    UpdateusercredentialsComponent,
    AddusercredentialsComponent,
    AddoncustomerComponent,
    PaymentreceiptComponent,
    SuperadminComponent,
    AddadminComponent,
    UpdateadminComponent,
    UpdateaddoncustomerComponent,
    ReviewsComponent,
    AddreviewComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatToolbarModule,
    MatButtonModule,
    MatPseudoCheckboxModule,
    MatIconModule,
    MatExpansionModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot([]),
    BrowserAnimationsModule
  ],
  providers: [
    Partner,
    Users,
    Trip,
    Booking,
    TripService,
    LoginService,
    AdminServiceService
  ],
  bootstrap: [AppComponent]
})

export class AppModule { }
