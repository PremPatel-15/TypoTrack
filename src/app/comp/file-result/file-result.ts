import { Component, signal, computed } from '@angular/core';
import { TestService } from '../../service/testService';

@Component({
  selector: 'app-file-result',
  imports: [],
  templateUrl: './file-result.html',
  styleUrl: './file-result.css',
})
export class FileResult {
  textData = signal<string | undefined>('');
  constructor(public testservice: TestService) {}

  wrongWords = computed(() => {
    const text = this.testservice.fileData();

    if (!text) return [];

    const dictionary = new Set(['hello', 'world', 'this', 'is', 'angular']);

    return text
      .toLowerCase()
      .split(/\s+/)
      .filter((word) => word && !dictionary.has(word));
  });
}
