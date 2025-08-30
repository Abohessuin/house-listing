import {
  Component,
  ChangeDetectionStrategy,
  inject,
  OnInit,
} from '@angular/core';
import { Router } from '@angular/router';
import { LoginFormComponent } from '../../features/auth/components/login-form/login-form.component';
import { AuthService } from '../../features/auth/services/auth.service';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [MatCardModule, LoginFormComponent],
  templateUrl: './login-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent implements OnInit {
  private router = inject(Router);
  auth = inject(AuthService);

  ngOnInit(): void {
    this.auth.hydrate();
    if (this.auth.isAuthenticated()) this.router.navigateByUrl('/');
  }

  onSubmit({ username, password }: { username: string; password: string }) {
    this.auth.login(username, password);
  }
}
