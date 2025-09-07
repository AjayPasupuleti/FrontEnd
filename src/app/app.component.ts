import { Component } from '@angular/core';
import { Router,NavigationStart } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Application';
  showMenu:boolean=false;
  id:number=0;
  constructor(private router:Router){
    router.events.forEach((event)=>{
      if(event instanceof NavigationStart){
        this.showMenu=event.url!=='/home' && event.url!=='/login' && event.url!=='/register'
         && event.url!=='/plan-your-trip' && event.url!=='/notavailable' && event.url!=='/loginhome' 
         && event.url!=='/booking' && event.url!=="/success" && event.url!=='/admin' && event.url!=="/createpartner"
         && event.url!==`/updatepartner/${this.id}`
      }
    });
  }
}
