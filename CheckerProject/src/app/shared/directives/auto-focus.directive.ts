/**
 * Директива для автоматической установки фокуса на элемент
 * Используется для улучшения UX при открытии форм
 */
import { Directive, ElementRef, AfterViewInit } from '@angular/core';

@Directive({
  selector: '[appAutoFocus]',
  standalone: true
})
export class AutoFocusDirective implements AfterViewInit {
  constructor(private el: ElementRef) {}
  ngAfterViewInit() {
    // Используем setTimeout для корректной работы после рендеринга
    setTimeout(() => this.el.nativeElement.focus(), 0);
  }
} 