
import { Component, ElementRef, HostListener, Renderer2, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  @ViewChild('cursorDot') cursorDot!: ElementRef<HTMLDivElement>;
  @ViewChild('cursorRing') cursorRing!: ElementRef<HTMLDivElement>;

  constructor(private renderer: Renderer2) {}

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (!this.cursorDot || !this.cursorRing) return;

    const x = event.clientX;
    const y = event.clientY;

    this.renderer.setStyle(this.cursorDot.nativeElement, 'opacity', '1');
    this.renderer.setStyle(this.cursorRing.nativeElement, 'opacity', '1');

    this.renderer.setStyle(
      this.cursorDot.nativeElement,
      'left',
      `${x}px`
    );

    this.renderer.setStyle(
      this.cursorDot.nativeElement,
      'top',
      `${y}px`
    );

    this.renderer.setStyle(
      this.cursorRing.nativeElement,
      'left',
      `${x}px`
    );

    this.renderer.setStyle(
      this.cursorRing.nativeElement,
      'top',
      `${y}px`
    );
  }

  @HostListener('document:mouseover', ['$event'])
  onMouseOver(event: MouseEvent): void {
    if (!this.cursorRing || !(event.target instanceof Element)) return;

    const interactive = event.target.closest(
      'a, button, [role="button"], .stat-card, .task-item'
    );

    if (interactive) {
      this.renderer.addClass(
        this.cursorRing.nativeElement,
        'cursor-hover'
      );
    } else {
      this.renderer.removeClass(
        this.cursorRing.nativeElement,
        'cursor-hover'
      );
    }
  }

  @HostListener('document:mouseleave')
  onMouseLeave(): void {
    if (this.cursorDot && this.cursorRing) {
      this.renderer.setStyle(this.cursorDot.nativeElement, 'opacity', '0');
      this.renderer.setStyle(this.cursorRing.nativeElement, 'opacity', '0');
    }
  }

  @HostListener('document:mouseenter')
  onMouseEnter(): void {
    if (this.cursorDot && this.cursorRing) {
      this.renderer.setStyle(this.cursorDot.nativeElement, 'opacity', '1');
      this.renderer.setStyle(this.cursorRing.nativeElement, 'opacity', '1');
    }
  }
}
