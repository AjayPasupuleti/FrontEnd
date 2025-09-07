import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddusercredentialsComponent } from './addusercredentials.component';

describe('AddusercredentialsComponent', () => {
  let component: AddusercredentialsComponent;
  let fixture: ComponentFixture<AddusercredentialsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddusercredentialsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddusercredentialsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
