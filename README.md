# Registration Form SPA

## Description
Angular SPA demonstrating a user registration form with Reactive Forms and validation.

### Fields and Validation
- `firstName`, `lastName`: required, minlength 2, maxlength 50
- `email`: required, valid email format
- `password`: required, minlength 8, must contain letters and numbers
- `confirmPassword`: must match `password`
- `birthDate`: required, user must be ≥ 14 years old

### Features
- Error messages displayed under each field
- Submit button disabled until form is valid
- After submit, displays JSON summary of entered data (password excluded)

## Project Structure
src/
app/
pages/
registration-form/
registration-form.component.ts
registration-form.component.html
registration-form.component.scss
app.module.ts
app.routing.ts
main.ts
package.json
README.md

## How to Run
1. Install dependencies:
```bash
npm install
```
2. Start dev server:
```bash
ng serve
```
3. Open browser at:
```bash
http://localhost:4200
```
## Technologies

Angular 17+

TypeScript

Reactive Forms

Custom Validators
