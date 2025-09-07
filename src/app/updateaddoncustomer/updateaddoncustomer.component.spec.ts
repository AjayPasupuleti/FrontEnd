import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateaddoncustomerComponent } from './updateaddoncustomer.component';

describe('UpdateaddoncustomerComponent', () => {
  let component: UpdateaddoncustomerComponent;
  let fixture: ComponentFixture<UpdateaddoncustomerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpdateaddoncustomerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateaddoncustomerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
