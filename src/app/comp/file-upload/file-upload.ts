import { Component } from '@angular/core';
import { TestService } from '../../service/testService';

@Component({
  selector: 'app-file-upload',
  imports: [],
  templateUrl: './file-upload.html',
  styleUrl: './file-upload.css',
})
export class FileUpload {
  fileContent: string = '';

  constructor(private textservice: TestService) {}

  onFileSelected(event: any) {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      const text = reader.result as string;
      console.log(text);
      this.textservice.setText(text);
    };

    reader.readAsText(file);
  }
}
