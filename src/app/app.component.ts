import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ApiService, SortResponse } from './services/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FormsModule,
    JsonPipe,
    MatToolbarModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatSnackBarModule,
    MatTabsModule,
    MatTooltipModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly snackBar = inject(MatSnackBar);

  inputString = '';
  sortResult: SortResponse | null = null;
  sortLoading = false;

  email = '';
  apiUrl = '';
  validateResult: unknown = null;
  validateLoading = false;

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      this.apiUrl = `${window.location.origin}/api/sort`;
    }
  }

  sortString(): void {
    const value = this.inputString.trim();
    if (!value) {
      this.toast('Enter a string first!');
      return;
    }

    this.sortLoading = true;
    this.sortResult = null;

    this.api.sortString(value).subscribe({
      next: (res) => {
        this.sortResult = res;
        this.sortLoading = false;
      },
      error: () => {
        this.toast('Something went wrong sorting your string');
        this.sortLoading = false;
      },
    });
  }

  validateEndpoint(): void {
    if (!this.email.trim() || !this.apiUrl.trim()) {
      this.toast('Please fill in both fields');
      return;
    }

    this.validateLoading = true;
    this.validateResult = null;

    this.api.validateEndpoint(this.apiUrl.trim(), this.email.trim()).subscribe({
      next: (res) => {
        this.validateResult = res;
        this.validateLoading = false;
      },
      error: (err) => {
        this.validateResult = err.error ?? { error: 'Validation request failed' };
        this.validateLoading = false;
      },
    });
  }

  copyJson(data: unknown): void {
    const text = JSON.stringify(data, null, 2);
    navigator.clipboard.writeText(text).then(() => this.toast('Copied to clipboard!'));
  }

  private toast(message: string): void {
    this.snackBar.open(message, 'OK', { duration: 3000 });
  }
}
