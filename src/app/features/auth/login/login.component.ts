import { Component, inject }    from '@angular/core';
import { CommonModule }         from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink }   from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  private fb     = inject(FormBuilder);
  private auth   = inject(AuthService);
  private router = inject(Router);

  form = this.fb.group({
    login:   ['', [Validators.required]],
    password: ['', Validators.required],
  });

  loading    = false;
  errorMsg   = '';
  blockedMsg = '';
  /** Contador de intentos fallidos */
  private attempts = 0;

  submit(): void {
    if (this.form.invalid) return;
    this.loading  = true;
    this.errorMsg = '';

    this.auth.login(this.form.getRawValue() as any).subscribe({
      next: res => {
        this.loading  = false;
        this.attempts = 0;
        this.router.navigate(['/admin']);
      },
      error: err => {
        this.loading = false;
        this.attempts++;
        if (this.attempts >= 3 || err?.error?.code === 'ACCOUNT_BLOCKED') {
          this.blockedMsg = 'Cuenta bloqueada. Comunícate con el Administrador para restablecer el acceso.';
        } else {
          this.errorMsg = `Credenciales incorrectas. Intento ${this.attempts} de 3.`;
        }
      }
    });
  }

  goBooking(){
    this.router.navigate(['/booking/new']);
  }
}