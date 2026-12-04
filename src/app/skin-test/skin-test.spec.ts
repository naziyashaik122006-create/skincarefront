import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkinTest } from './skin-test';

describe('SkinTest', () => {
  let component: SkinTest;
  let fixture: ComponentFixture<SkinTest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkinTest],
    }).compileComponents();

    fixture = TestBed.createComponent(SkinTest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
