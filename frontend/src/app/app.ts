import { Component, signal } from '@angular/core';
import { DetectionResult } from './detection-result/detection-result';
import { PageTitle } from './page-title/page-title';
import { TextInput } from './text-input/text-input';

@Component({
  imports: [DetectionResult, PageTitle, TextInput],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
}
