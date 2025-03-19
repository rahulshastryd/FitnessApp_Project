import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramSessionDetailComponent } from './program-session-detail.component';

describe('ProgramSessionDetailComponent', () => {
  let component: ProgramSessionDetailComponent;
  let fixture: ComponentFixture<ProgramSessionDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramSessionDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgramSessionDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
