import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router, RouterModule } from "@angular/router";
import { MatButtonModule } from "@angular/material/button";
import { MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatSnackBar, MatSnackBarModule } from "@angular/material/snack-bar";
import { SupabaseService } from "../../services/supabase.service";

@Component({
  selector: "app-login",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
  ],
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.css"],
})
export class LoginComponent {
  email = "";
  password = "";
  loading = false;
  hidePassword = true;

  constructor(
    private supabase: SupabaseService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  private showMessage(message: string, type: 'success' | 'error' = 'error') {
    this.snackBar.open(message, 'Fechar', {
      duration: 5000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: [`snackbar-${type}`]
    });
  }

  private validateForm(): string | null {
    if (!this.email) {
      return "Por favor, preencha seu email!";
    }

    if (!this.email.includes("@")) {
      return "Email inválido!";
    }

    if (!this.password) {
      return "Por favor, preencha sua senha!";
    }

    return null;
  }

  async onLogin() {
    const validationError = this.validateForm();
    if (validationError) {
      this.showMessage(validationError, 'error');
      return;
    }

    this.loading = true;
    try {
      await this.supabase.login(this.email, this.password);
      this.showMessage("Login realizado com sucesso!", 'success');
      setTimeout(() => {
        this.router.navigate(["/"]); // redireciona para Home
      }, 1000);
    } catch (err: any) {
      console.error("Erro ao fazer login:", err);
      this.showMessage(err.message || "Erro ao fazer login!", 'error');
    } finally {
      this.loading = false;
    }
  }
}
