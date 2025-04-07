import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpcmComponent } from './opcm.component';

describe('OpcmComponent', () => {
  let component: OpcmComponent;
  let fixture: ComponentFixture<OpcmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OpcmComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpcmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
