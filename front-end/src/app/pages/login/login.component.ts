import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../core/service/user.service';
import { LoginRequest } from '../../core/models/LoginRequest';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../shared/material.module';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  public loginForm: FormGroup; 
  public error: boolean = false;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router
  ) {

    this.loginForm = this.fb.group({
      login: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  public submit(): void {
    this.error = false;
    if (this.loginForm.valid) {
      const request = this.loginForm.value as LoginRequest;
      
      this.userService.login(request).subscribe({
        next: (token: string) => {
          console.log('Token reçu:', token);
          localStorage.setItem('token', token); 
          this.router.navigate(['/']);
          alert("Authentification réussie ! Token reçu.");
        },
        error: (err) => {
          console.error(err);
          this.error = true;
        }
      });
    }
  }
}