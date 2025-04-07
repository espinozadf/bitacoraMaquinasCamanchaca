import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OptfComponent } from './optf.component';

describe('OptfComponent', () => {
  let component: OptfComponent;
  let fixture: ComponentFixture<OptfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OptfComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OptfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
