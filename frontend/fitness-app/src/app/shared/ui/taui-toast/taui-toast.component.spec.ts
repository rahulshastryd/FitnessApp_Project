import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TauiToastComponent } from './taui-toast.component';

describe('TauiToastComponent', () => {
  let component: TauiToastComponent;
  let fixture: ComponentFixture<TauiToastComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TauiToastComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TauiToastComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
