import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddoncustomerComponent } from './addoncustomer.component';

describe('AddoncustomerComponent', () => {
  let component: AddoncustomerComponent;
  let fixture: ComponentFixture<AddoncustomerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddoncustomerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddoncustomerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
