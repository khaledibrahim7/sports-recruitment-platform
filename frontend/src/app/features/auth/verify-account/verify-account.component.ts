import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { USER_MESSAGES } from '../../../core/config/user-messages.catalog';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-verify-account',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <main class="auth-container">
      <section class="glass-card auth-card text-center" aria-live="polite">
        <h2>تأكيد الحساب</h2>
        <p>{{ message }}</p>
        @if (canResend) {
          <label for="accountEmail">بريد حساب اللاعب</label>
          <input id="accountEmail" type="email" [(ngModel)]="email" maxlength="150" autocomplete="email" class="form-control mb-3" />
          <button type="button" class="btn btn-outline mb-3" [disabled]="resending || !email" (click)="resend()">
            {{ resending ? 'جارٍ الإرسال...' : 'إعادة إرسال رابط التأكيد' }}
          </button>
        }
        @if (finished) { <a routerLink="/login" class="btn btn-primary">الانتقال لتسجيل الدخول</a> }
      </section>
    </main>
  `,
  styles: [`:host { display:block; padding:3rem 1rem; } .auth-card { max-width:34rem; margin:auto; padding:2rem; }`]
})
export class VerifyAccountComponent implements OnInit {
  private readonly title = inject(Title);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);
  message: string = USER_MESSAGES.AUTH.VERIFY_CHECKING;
  finished = false;
  canResend = false;
  resending = false;
  email = '';

  ngOnInit(): void {
    this.title.setTitle('تأكيد الحساب | الكورة لعبتنا');
    const token = this.route.snapshot.queryParamMap.get('token') ?? '';
    const kind = this.route.snapshot.queryParamMap.get('kind') === 'guardian' ? 'guardian' : 'email';
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { token: null, kind: null },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
    if (!token) {
      this.message = USER_MESSAGES.AUTH.VERIFY_PROMPT_EMAIL;
      this.finished = true;
      this.canResend = true;
      return;
    }
    this.auth.verifyAccount(token, kind).subscribe({
      next: () => {
        this.message = kind === 'guardian'
          ? USER_MESSAGES.AUTH.VERIFY_GUARDIAN_SUCCESS
          : USER_MESSAGES.AUTH.VERIFY_EMAIL_SUCCESS;
        this.finished = true;
      },
      error: () => {
        this.message = USER_MESSAGES.AUTH.VERIFY_LINK_EXPIRED;
        this.finished = true;
        this.canResend = true;
      }
    });
  }

  resend(): void {
    this.resending = true;
    this.auth.resendVerification(this.email).subscribe({
      next: () => {
        this.message = USER_MESSAGES.AUTH.VERIFY_RESEND_ACCEPTED;
        this.resending = false;
      },
      error: () => {
        this.message = USER_MESSAGES.AUTH.VERIFY_RESEND_BUSY;
        this.resending = false;
      }
    });
  }
}
