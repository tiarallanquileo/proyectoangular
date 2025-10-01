import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Constact } from './constact';

describe('Constact', () => {
  let component: Constact;
  let fixture: ComponentFixture<Constact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Constact]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Constact);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
