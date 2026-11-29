import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutOurManagingDirectorsComponent } from './about-our-managing-directors.component';

describe('AboutOurManagingDirectorsComponent', () => {
  let component: AboutOurManagingDirectorsComponent;
  let fixture: ComponentFixture<AboutOurManagingDirectorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutOurManagingDirectorsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AboutOurManagingDirectorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
