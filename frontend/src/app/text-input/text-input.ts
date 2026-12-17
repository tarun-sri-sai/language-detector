import { Component, computed, inject, signal } from '@angular/core';
import { LanguageDetector } from '../language-detector';

@Component({
  selector: 'app-input',
  templateUrl: './text-input.html',
})
export class TextInput {
  private readonly detector = inject(LanguageDetector);

  protected readonly minCharacters = 20;
  protected readonly text = signal('');
  protected readonly isValidLength = computed(
    () => this.text().trim().replace(/\s+/g, ' ').length >= this.minCharacters,
  );

  protected onInput(value: string): void {
    this.text.set(value);

    if (this.isValidLength()) {
      this.detector.detect(value);
    }
  }
}
