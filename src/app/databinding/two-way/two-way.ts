import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// Define User interface
export interface User {
  id: number;
  name?: string;
  position?: string;
  department?: string;
  details?: {
    role: [number, string];  // Tuple type: [id, roleName]
  };
}

@Component({
  selector: 'app-two-way',
  imports: [FormsModule, CommonModule],
  templateUrl: './two-way.html',
  styleUrl: './two-way.css',
})
export class TwoWay {
  // ─────────────────────────────────────────────────────────────
  // SECTION A: Basic Two-Way Binding Properties
  // [(ngModel)] syncs the component property AND the input field
  // ─────────────────────────────────────────────────────────────
  
  // FIXED: Changed twoWName to twoWayName to match template
  twoWayName: string = 'Juan Dela Cruz';  // Was twoWName, now twoWayName
  twoWayEmail: string = '';
  twoWayAge: number = 20;
  twoWayGender: string = 'male';
  twoWaySubscribed: boolean = false;
  twoWayLanguage: string = 'TypeScript';
  twoWayRating: number = 3;
  twoWayColor: string = '#3b82f6';

  // Language options for select dropdown
  programmingLanguages: string[] = ['TypeScript', 'JavaScript', 'Python', 'Java', 'C#'];

  // Additional properties
  i: number = 0;
  // REMOVED: Duplicate twoWayName property (you had two of them)
  selectedColor: string = '#2E75B6';
  rangeValue: number = 50;
  selectedOption: string = 'option1';
  
  // Selected user properties
  selectedId: number | null = null;
  selectedName: string = '';
  selectedDepartment: string = '';
  selectedPosition: string = '';
  selectedRole: string = '';

  // Users array
  user: User[] = [
    {
      id: 1,
      name: 'John Doe',
      position: 'Developer',
      department: 'IT',
      details: { role: [1, 'Admin'] }
    },
    {
      id: 2,
      name: 'Jane Smith',
      position: 'Designer',
      department: 'Creative',
      details: { role: [2, 'Editor'] }
    },
    {
      id: 3,
      name: 'Alice Johnson',
      position: 'Manager',
      department: 'Management',
      details: { role: [3, 'Viewer'] }
    }
  ];

  // ─────────────────────────────────────────────────────────────
  // SECTION B: Methods
  // ─────────────────────────────────────────────────────────────

  onClick(u: User): void {
    console.log('Button clicked!');
    this.selectedId = u.id;
    this.selectedName = u.name || '';
    this.selectedDepartment = u.department || '';
    this.selectedPosition = u.position || '';
    // FIXED: Safe navigation with proper null checking
    this.selectedRole = u.details?.role?.[1] || '';
  
    console.log(`Selected User ID: ${this.selectedId}`);
    console.log(`Selected User Name: ${this.selectedName}`);
    console.log(`Selected User Role: ${this.selectedRole}`);
  }

  // Generated profile output
  get profileSummary(): string {
    const sub = this.twoWaySubscribed ? 'Subscribed' : 'Not subscribed';
    return `${this.twoWayName}, ${this.twoWayAge} years old, ${this.twoWayGender}. ` +
           `Prefers ${this.twoWayLanguage}. Rating: ${this.twoWayRating}/5. ${sub}.`;
  }

  // Reset the entire form programmatically
  resetForm(): void {
    this.twoWayName = 'Juan Dela Cruz';
    this.twoWayEmail = '';
    this.twoWayAge = 20;
    this.twoWayGender = 'male';
    this.twoWaySubscribed = false;
    this.twoWayLanguage = 'TypeScript';
    this.twoWayRating = 3;
    this.twoWayColor = '#3b82f6';
    this.selectedColor = '#2E75B6';
    this.rangeValue = 50;
    this.selectedOption = 'option1';
    this.selectedId = null;
    this.selectedName = '';
    this.selectedDepartment = '';
    this.selectedPosition = '';
    this.selectedRole = '';
  }
}