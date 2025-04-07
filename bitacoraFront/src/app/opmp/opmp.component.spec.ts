import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpmpComponent } from './opmp.component';

describe('OpmpComponent', () => {
  let component: OpmpComponent;
  let fixture: ComponentFixture<OpmpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OpmpComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpmpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
