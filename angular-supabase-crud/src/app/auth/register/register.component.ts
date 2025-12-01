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
  selector: "app-register",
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
  templateUrl: "./register.component.html",
  styleUrls: ["./register.component.css"],
})
export class RegisterComponent {
  email = "";
  password = "";
  confirmPassword = "";
  loading = false;
  hidePassword = true;
  hideConfirmPassword = true;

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
      return "Por favor, preencha a senha!";
    }

    if (this.password.length < 6) {
      return "A senha deve ter no mínimo 6 caracteres!";
    }

    if (!this.confirmPassword) {
      return "Por favor, confirme sua senha!";
    }

    if (this.password !== this.confirmPassword) {
      return "As senhas não coincidem!";
    }

    return null;
  }

  async onRegister() {
    const validationError = this.validateForm();
    if (validationError) {
      this.showMessage(validationError, 'error');
      return;
    }

    this.loading = true;
    try {
      await this.supabase.register(this.email, this.password);
      this.showMessage(
        "Cadastro realizado com sucesso! Verifique seu email para confirmar.",
        'success'
      );
      setTimeout(() => {
        this.router.navigate(["/login"]);
      }, 2000);
    } catch (err: any) {
      console.error("Erro ao cadastrar:", err);
      this.showMessage(err.message || "Erro ao realizar cadastro!", 'error');
    } finally {
      this.loading = false;
    }
  }
}
