import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Signal, WritableSignal, computed, inject, signal, Inject, AfterViewInit, PLATFORM_ID, Renderer2 } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCard } from "@angular/material/card";
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Meta, Title } from '@angular/platform-browser';


@Component({
  selector: 'app-reverse-text',
  imports: [MatCard, MatFormFieldModule, MatInputModule, CommonModule, FormsModule, MatButtonModule, MatIconModule],
  templateUrl: './reverse-text.component.html',
  styleUrl: './reverse-text.component.scss',
  standalone: true
})
export class ReverseTextComponent implements AfterViewInit {
  inputText: WritableSignal<string> = signal('');
  reversedText: Signal<string>;

  constructor(
    @Inject(PLATFORM_ID) private platformId: any,
    private titleService: Title,
    private metaService: Meta,
    private renderer: Renderer2
  ) {
    this.inputText = signal('');
    this.reversedText = computed(() => this.inputText().split('').reverse().join(''));
    this.setSEO();
  }

  ngAfterViewInit() {
    this.addJsonLd();
  }

  copyText() {
    navigator.clipboard.writeText(this.reversedText()).then(() => {
      this.openSnackBar('Text copied to clipboard!', 'Close');
    });
  }

  private _snackBar = inject(MatSnackBar);

  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action);
  }

  private setSEO() {
    this.titleService.setTitle('Reverse Text Tool | Instantly Flip & Copy Text Online');
    this.metaService.addTags([
      { name: 'description', content: 'Reverse any text instantly online. Copy the flipped text to your clipboard with one click. Useful for fun, puzzles, and creative writing.' },
      { name: 'keywords', content: 'Reverse Text, Flip Text, Online Text Reverser, Text Tool, Copy Reversed Text' },
      { property: 'og:title', content: 'Reverse Text Tool' },
      { property: 'og:description', content: 'Instantly reverse any text and copy it online. Great for fun, puzzles, and creative writing.' },
      { property: 'og:image', content: 'https://toolteeno.com/assets/tools/download.png' },
      { property: 'og:url', content: 'https://toolteeno.com/reverse-text' }
    ]);
  }

  private addJsonLd() {
    if (isPlatformBrowser(this.platformId)) {
      const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": "Reverse Text Tool",
        "description": "Instantly reverse any text and copy it online. Great for fun, puzzles, and creative writing.",
        "url": "https://toolteeno.com/reverse-text",
        "applicationCategory": "Utility"
      };
      const script = this.renderer.createElement('script');
      script.type = 'application/ld+json';
      script.text = JSON.stringify(jsonLd);
      this.renderer.appendChild(document.head, script);
    }
  }
}
