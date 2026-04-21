  import { Injectable, signal } from '@angular/core';

  @Injectable({
    providedIn: 'root',
  })
  export class TestService {
    fileData = signal<string | undefined>(undefined);

    setText(value: string) {
      this.fileData.set(value);
    }
  }
