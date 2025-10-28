import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false,
})
export class RegisterPage {
  email = '';
  password = '';
  confirmPassword = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  async onRegister() {
    if (this.password !== this.confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }

    this.loading = true;
    try {
      await this.auth.register(this.email, this.password);
      alert('Registro exitoso');
      this.router.navigate(['/home']);
    } catch (e: any) {
      alert('Error al registrarse: ' + e.message);
    } finally {
      this.loading = false;
    }
  }
}
