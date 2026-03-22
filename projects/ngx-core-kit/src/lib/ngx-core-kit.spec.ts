import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgxCoreKit } from './ngx-core-kit';

describe('NgxCoreKit', () => {
  let component: NgxCoreKit;
  let fixture: ComponentFixture<NgxCoreKit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxCoreKit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgxCoreKit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
