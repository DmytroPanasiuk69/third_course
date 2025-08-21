import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registration-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registration-form.html',
  styleUrls: ['./registration-form.scss']
})
export class RegistrationForm {
  registrationForm: FormGroup;
  submitted = false;
  formData: any = null;

  constructor(private fb: FormBuilder) {
    this.registrationForm = this.fb.group(
      {
        firstName: [
          '',
          [Validators.required, Validators.minLength(2), Validators.maxLength(50)]
        ],
        lastName: [
          '',
          [Validators.required, Validators.minLength(2), Validators.maxLength(50)]
        ],
        email: ['', [Validators.required, Validators.email]],
        password: [
          '',
          [
            Validators.required,
            Validators.minLength(8),
            this.passwordComplexityValidator
          ]
        ],
        confirmPassword: ['', Validators.required],
        birthDate: ['', [Validators.required, this.minAgeValidator(14)]]
      },
      { validators: this.passwordsMatchValidator }
    );
  }

  // Доступ до контролів форми у шаблоні
  get f() {
    return this.registrationForm.controls;
  }

  // Перевірка складності пароля: мінімум одна літера і одна цифра
  passwordComplexityValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (!value) return null;
    const hasLetter = /[a-zA-Z]/.test(value);
    const hasNumber = /\d/.test(value);
    return hasLetter && hasNumber ? null : { passwordComplexity: true };
  }

  // Перевірка збігу паролів
  passwordsMatchValidator(group: AbstractControl): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordsMismatch: true };
  }

  // Мінімальний вік
  minAgeValidator(minAge: number) {
    return (control: AbstractControl): ValidationErrors | null => {
      const birthDate = new Date(control.value);
      if (isNaN(birthDate.getTime())) return null; // якщо дата не валідна
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
      ) {
        age--;
      }
      return age >= minAge ? null : { minAge: true };
    };
  }

  onSubmit() {
    this.submitted = true;
    if (this.registrationForm.valid) {
      this.formData = this.registrationForm.value;
      console.log('Form submitted:', this.formData);
    }
  }
}
