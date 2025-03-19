import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramSessionListComponent } from './program-session-list.component';

describe('ProgramSessionListComponent', () => {
  let component: ProgramSessionListComponent;
  let fixture: ComponentFixture<ProgramSessionListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramSessionListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgramSessionListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
