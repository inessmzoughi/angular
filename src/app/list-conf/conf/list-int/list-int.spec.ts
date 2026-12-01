import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListInt } from './list-int';

describe('ListInt', () => {
  let component: ListInt;
  let fixture: ComponentFixture<ListInt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListInt],
    }).compileComponents();

    fixture = TestBed.createComponent(ListInt);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
