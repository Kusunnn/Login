import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
  ValidatorFn,
} from '@angular/forms';

type LoginFormModel = {
  email: FormControl<string>;
  password: FormControl<string>;
  rememberMe: FormControl<boolean>;
};

const strongPasswordValidator: ValidatorFn = (
  control: AbstractControl<string>,
): ValidationErrors | null => {
  const value = control.value ?? '';
  const hasLetter = /[A-Za-z]/.test(value);
  const hasNumber = /\d/.test(value);
  return hasLetter && hasNumber ? null : { weakPassword: true };
};

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);

  loginForm: FormGroup<LoginFormModel> = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8), strongPasswordValidator]],
    rememberMe: [false],
  });

  showPassword = false;
  submitted = false;
  isSubmitting = false;

  get emailCtrl(): FormControl<string> {
    return this.loginForm.controls.email;
  }

  get passwordCtrl(): FormControl<string> {
    return this.loginForm.controls.password;
  }

  controlInvalid(control: FormControl<string>): boolean {
    return control.invalid && (control.touched || this.submitted);
  }

  hasError(control: FormControl<string>, errorKey: string): boolean {
    return !!control.errors?.[errorKey] && (control.touched || this.submitted);
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    this.submitted = true;
    this.loginForm.markAllAsTouched();
    if (this.loginForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    const credentials = this.loginForm.getRawValue();

    // Demo de envío para observar estado cargando/éxito.
    setTimeout(() => {
      console.log('Submitting:', credentials);
      this.isSubmitting = false;
      this.loginForm.reset({
        email: credentials.email,
        password: '',
        rememberMe: credentials.rememberMe,
      });
      this.submitted = false;
    }, 900);
  }
}
