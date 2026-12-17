import { Component, inject } from '@angular/core';
import { LanguageDetector } from '../language-detector';

@Component({
  selector: 'app-result',
  templateUrl: './detection-result.html',
  styleUrl: './detection-result.css',
})
export class DetectionResult {
  protected readonly language = inject(LanguageDetector).language;
}
