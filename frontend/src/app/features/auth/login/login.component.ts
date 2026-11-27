import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Title } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { USER_MESSAGES } from '../../../core/config/user-messages.catalog';
import { I18nService } from '../../../core/i18n/i18n.service';
import { AuthService } from '../../../core/services/auth.service';
import {
  isValidEmailAddress,
  isWithinUtf8ByteLimit
} from '../../../core/validators/form-validation.rules';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  private readonly title = inject(Title);
  public readonly i18n = inject(I18nService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  public email = '';
  public password = '';
  public isLoading = false;
  public errorMessage = '';
  public requiresVerification = false;
  private readonly returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';

  ngOnInit(): void {
    this.title.setTitle(this.i18n.pages().auth.loginPageTitle);
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/profile']);
    }
  }

  public onSubmit(): void {
    const normalizedEmail = this.email.trim().toLowerCase();
    if (!normalizedEmail || !this.password) {
      this.errorMessage = USER_MESSAGES.AUTH.REQUIRED_CREDENTIALS;
      return;
    }
    if (!isValidEmailAddress(normalizedEmail)) {
      this.errorMessage = USER_MESSAGES.AUTH.INVALID_EMAIL;
      return;
    }
    if (!isWithinUtf8ByteLimit(this.password)) {
      this.errorMessage = USER_MESSAGES.AUTH.LOGIN_REJECTED;
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.requiresVerification = false;

    this.authService.login({ email: normalizedEmail, password: this.password }).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success) {
          this.router.navigateByUrl(this.returnUrl);
        }
      },
      error: () => {
        this.isLoading = false;
        this.requiresVerification = true;
        this.errorMessage = USER_MESSAGES.AUTH.LOGIN_REJECTED;
      }
    });
  }
}
