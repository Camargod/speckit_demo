import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestMaterial } from './test-material';

describe('TestMaterial', () => {
  let component: TestMaterial;
  let fixture: ComponentFixture<TestMaterial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestMaterial]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TestMaterial);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
