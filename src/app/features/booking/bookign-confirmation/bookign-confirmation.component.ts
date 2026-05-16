import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-bookign-confirmation',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './bookign-confirmation.html',
  styleUrl: './bookign-confirmation.css',
})
export class BookignConfirmationComponent {}
