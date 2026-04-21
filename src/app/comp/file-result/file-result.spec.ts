import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileResult } from './file-result';

describe('FileResult', () => {
  let component: FileResult;
  let fixture: ComponentFixture<FileResult>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FileResult],
    }).compileComponents();

    fixture = TestBed.createComponent(FileResult);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
