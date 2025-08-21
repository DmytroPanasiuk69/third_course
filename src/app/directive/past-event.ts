import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[pastEvent]',
  standalone: true
})
export class PastEventDirective implements OnInit {
  @Input('pastEvent') eventDate!: Date;

  constructor(private el: ElementRef) {}

  ngOnInit() {
    const now = new Date();
    if (new Date(this.eventDate) < now) {
      this.el.nativeElement.style.color = 'gray';
      this.el.nativeElement.style.opacity = '0.6';
    }
  }
}
