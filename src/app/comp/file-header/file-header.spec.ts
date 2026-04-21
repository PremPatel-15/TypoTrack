import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileHeader } from './file-header';

describe('FileHeader', () => {
  let component: FileHeader;
  let fixture: ComponentFixture<FileHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FileHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(FileHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
