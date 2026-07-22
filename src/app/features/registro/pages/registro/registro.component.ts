import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { passwordMatchValidator } from '../../validators/password-match.validator';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.scss']
})
export class RegistroComponent {

  form: FormGroup;
  datosEnviados: any = null;
  mostrarPassword: boolean = false;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nombreCompleto: ['', [Validators.required, Validators.minLength(3)]],
      correo: ['', [Validators.required, Validators.email]],
      nombreUsuario: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9_]+$')]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmarPassword: ['', Validators.required],
      edad: ['', [Validators.required, Validators.min(15), Validators.max(90)]],
      terminos: [false, Validators.requiredTrue]
    }, { validators: passwordMatchValidator() });
  }

  get f() {
    return this.form.controls;
  }

  get fortaleza(): string {
    const pass = this.f['password'].value;
    if (!pass || pass.length < 8) return 'debil';
    const fuerte = /[A-Z]/.test(pass) && /[0-9]/.test(pass) && /[^a-zA-Z0-9]/.test(pass);
    const media = /[A-Z]/.test(pass) || /[0-9]/.test(pass);
    return fuerte ? 'fuerte' : media ? 'media' : 'debil';
  }

  enviar(): void {
    if (this.form.valid) {
      this.datosEnviados = {
        nombreCompleto: this.f['nombreCompleto'].value,
        correo: this.f['correo'].value,
        nombreUsuario: this.f['nombreUsuario'].value,
        edad: this.f['edad'].value
      };
      this.form.reset();
    }
  }
}