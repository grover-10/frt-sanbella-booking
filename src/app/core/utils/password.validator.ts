import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Valida las reglas de contraseña — HU-SEG-002:
 * - Mínimo 8 caracteres
 * - Al menos una letra mayúscula
 * - Al menos un número
 * - Al menos un carácter especial (@, #, $, %, etc.)
 */
export function passwordStrengthValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value: string = control.value ?? '';
    const errors: Record<string, boolean> = {};

    if (value.length < 8)              errors['minLength']     = true;
    if (!/[A-Z]/.test(value))          errors['uppercase']     = true;
    if (!/[0-9]/.test(value))          errors['number']        = true;
    if (!/[@#$%^&*!_\-+=?]/.test(value)) errors['specialChar'] = true;

    return Object.keys(errors).length ? errors : null;
  };
}

export function passwordMatchValidator(passwordField: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const parent = control.parent;
    if (!parent) return null;
    const password = parent.get(passwordField)?.value;
    return control.value !== password ? { passwordMismatch: true } : null;
  };
}
