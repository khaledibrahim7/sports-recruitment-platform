import { Component, OnInit, computed, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Title } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { I18nService } from '../../../core/i18n/i18n.service';
import { AuthPageMessages } from '../../../core/i18n/pages/auth.messages';
import { AuthService } from '../../../core/services/auth.service';
import {
  isValidEmailAddress,
  isWithinUtf8ByteLimit
} from '../../../core/validators/form-validation.rules';

type LoginErrorKey = 'requiredCredentials' | 'invalidEmail' | 'loginRejected';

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
  public readonly t = computed(() => this.i18n.pages().auth);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  public email = '';
  public password = '';
  public isLoading = false;
  public errorKey: LoginErrorKey | null = null;
  public requiresVerification = false;
  private readonly returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';

  private readonly syncTitleEffect = effect(() => {
    this.title.setTitle(this.t().loginPageTitle);
  });

  public get activeErrorMessage(): string {
    if (!this.errorKey) {
      return '';
    }
    const messages: AuthPageMessages = this.t();
    return messages[this.errorKey];
  }

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/profile']);
    }
  }

  public onSubmit(): void {
    const normalizedEmail = this.email.trim().toLowerCase();
    if (!normalizedEmail || !this.password) {
      this.errorKey = 'requiredCredentials';
      return;
    }
    if (!isValidEmailAddress(normalizedEmail)) {
      this.errorKey = 'invalidEmail';
      return;
    }
    if (!isWithinUtf8ByteLimit(this.password)) {
      this.errorKey = 'loginRejected';
      return;
    }

    this.isLoading = true;
    this.errorKey = null;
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
        this.errorKey = 'loginRejected';
      }
    });
  }
}
