import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FileUpload } from './comp/file-upload/file-upload';
import { FileHeader } from './comp/file-header/file-header';
import { FileResult } from './comp/file-result/file-result';

@Component({
  selector: 'app-root',
  imports: [FileHeader, FileUpload, FileResult],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
