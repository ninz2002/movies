import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TVShowComponent } from './tv-show.component';

describe('TVShowComponent', () => {
  let component: TVShowComponent;
  let fixture: ComponentFixture<TVShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TVShowComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TVShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
