import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { UserResponse } from '../../../../core/models/user.model';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../../../../core/services/user.service';
import { Role, RolesResponse } from '../../../../core/models/role.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserListComponent implements OnInit {
  private http = inject(HttpClient);
  users = signal<UserResponse | undefined>(undefined);
  private userService = inject(UserService)

  roles = signal<RolesResponse | undefined>(undefined);
  selectedRole = "";
  ngOnInit() {

    this.loadRoles();
  }

  loadRoles() {
    this.userService.loadRoles().subscribe(response => {
      this.roles.set(response)
    })
  }

  onRoleChange(event: Event): void {

    const value = (event.target as HTMLSelectElement).value;
    this.loadUsers()
  }

  loadUsers() {
    this.http.get<UserResponse>(`${environment.apiUrl}/usuario/load?rolId=${this.selectedRole}`).subscribe(u => this.users.set(u));
  }

  delete(id: any) {
    this.http.get<{}>(`${environment.apiUrl}/usuario/delete/${id}`).subscribe(() => this.loadUsers());
  }

}