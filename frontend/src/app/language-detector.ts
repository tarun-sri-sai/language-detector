import { HttpClient } from '@angular/common/http';
import { Service, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { EMPTY, catchError, debounceTime, filter, map, switchMap } from 'rxjs';

interface LanguageResponse {
  language_code: string;
}

@Service()
export class LanguageDetector {
  private readonly http = inject(HttpClient);
  private readonly text = signal('');

  readonly language = toSignal(
    toObservable(this.text).pipe(
      filter(Boolean),
      debounceTime(500),
      switchMap((text) =>
        this.http
          .get<LanguageResponse>('http://localhost/api/language', {
            params: { text_input: text },
          })
          .pipe(
            catchError((error) => {
              console.error("Couldn't compute language due to: ", error);
              return EMPTY;
            }),
          ),
      ),
      map((response) => response.language_code),
    ),
    { initialValue: '' },
  );

  detect(text: string): void {
    this.text.set(text);
  }
}
