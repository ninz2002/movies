import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardmComponent } from './cardm.component';

describe('CardmComponent', () => {
  let component: CardmComponent;
  let fixture: ComponentFixture<CardmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardmComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
