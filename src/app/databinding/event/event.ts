import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-event',
  imports: [FormsModule, CommonModule],
  templateUrl: './event.html',
  styleUrl: './event.css',
})
export class EventComponent {  // Renamed from 'Event' to 'EventComponent'
  // ─────────────────────────────────────────────────────────────
  // SECTION C: Event Binding Properties
  // These are updated BY the template when the user interacts.
  // The DOM PUSHES data into the component via event handlers.
  // ─────────────────────────────────────────────────────────────
  
  isButtonDisabled: boolean = true;
  buttonLabel: string = 'Disabled';
  clickCount: number = 0;
  lastKeyPressed: string = '';
  selectedColor: string = '#3b82f6';
  mousePosition: { x: number; y: number } = { x: 0, y: 0 };
  isHovered: boolean = false;
  typedInput: string = '';
  inputValue: string = '';
  formMessage: string = '';

  eventLog: string[] = [];  // records the last 5 events
  
  frameworks = [
    { name: 'angular', value: 'Angular' },
    { name: 'react', value: 'React' },
    { name: 'vue', value: 'Vue' }
  ];
  selectedFramework: string = 'angular';

  // Event handler: called when button is clicked
  onButtonClick(): void {
    this.clickCount++;
    this.isButtonDisabled = false; // Enable after first click
    this.buttonLabel = 'Enabled';
    this.logEvent(`Button clicked! Count: ${this.clickCount}`);
  }

  // Keyboard event handler
  onKeyPress(event: KeyboardEvent): void {
    this.lastKeyPressed = event.key;
    this.logEvent(`Key pressed: ${event.key}`);
  }

  // Mouse move handler
  onMouseMove(event: MouseEvent): void {
    this.mousePosition = { x: event.clientX, y: event.clientY };
  }

  // Input change handler - NOW WORKS because class is renamed
  onInputChange(event: Event): void {
    this.typedInput = (event.target as HTMLInputElement).value;
    this.logEvent(`Input changed: ${this.typedInput}`);
  }

  onMouseEnter(): void { 
    this.isHovered = true; 
    this.logEvent('Mouse entered');
  }
  
  onMouseLeave(): void { 
    this.isHovered = false; 
    this.logEvent('Mouse left');
  }

  onSelectionChange(value: string): void {
    console.log('ngModel value changed to:', value);
    this.selectedFramework = value;
    this.logEvent(`Framework selected: ${value}`);
  }
  
  // Color change handler - NOW WORKS
  onColorChange(event: Event): void {
    this.selectedColor = (event.target as HTMLInputElement).value;
    this.logEvent(`Color changed to: ${this.selectedColor}`);
  }

  // Form submit handler - NOW WORKS
  onFormSubmit(event: Event): void {
    event.preventDefault();  // stop native form submission
    this.formMessage = `Form submitted! Input was: "${this.inputValue}"`;
    this.logEvent(`Form submitted with: "${this.inputValue}"`);
    this.inputValue = '';    // reset input field
  }
 
  // Double-click handler
  onDoubleClick(): void {
    this.logEvent('Double-click detected!');
    alert('You double-clicked!');
  }
 
  // Right-click handler
  onRightClick(event: MouseEvent): void {
    event.preventDefault();  // prevent browser context menu
    this.logEvent(`Right-click at (${event.clientX}, ${event.clientY})`);
  }
 
  // Helper: keeps only the last 5 log entries
  private logEvent(msg: string): void {
    this.eventLog.unshift(`[${new Date().toLocaleTimeString()}] ${msg}`);
    if (this.eventLog.length > 5) this.eventLog.pop();
  }
}