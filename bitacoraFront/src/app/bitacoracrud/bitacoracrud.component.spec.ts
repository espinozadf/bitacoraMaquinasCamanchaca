import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BitacoracrudComponent } from './bitacoracrud.component';

describe('BitacoracrudComponent', () => {
  let component: BitacoracrudComponent;
  let fixture: ComponentFixture<BitacoracrudComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BitacoracrudComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BitacoracrudComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
