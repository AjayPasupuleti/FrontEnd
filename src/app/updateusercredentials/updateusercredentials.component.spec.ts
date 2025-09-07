import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateusercredentialsComponent } from './updateusercredentials.component';

describe('UpdateusercredentialsComponent', () => {
  let component: UpdateusercredentialsComponent;
  let fixture: ComponentFixture<UpdateusercredentialsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpdateusercredentialsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateusercredentialsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
