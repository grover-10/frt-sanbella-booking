import { Component, inject, OnInit, signal } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router, RouterLink, RouterModule } from '@angular/router';
import { Service } from '../../../../core/models/service.model';
import { passwordStrengthValidator } from '../../../../core/utils/password.validator';
import { Role } from '../../../../core/models/role.enum';
import { UserService } from '../../../../core/services/user.service';
import { response } from 'express';
import { single } from 'rxjs';
import { RolesResponse } from '../../../../core/models/role.model';
import { User } from '../../../../core/models/user.model';
import { DocumentsResponse } from '../../../../core/models/document.model';

@Component({
  selector: 'app-user-form',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserFormComponent implements OnInit {
  readonly Role = Role;
  //readonly roles   = [Role.ADMIN, Role.RECEPCIONISTA, Role.ESPECIALISTA];
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private userService = inject(UserService)
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  isEdit = false;
  services = signal<Service[]>([]);
  roles = signal<RolesResponse | undefined>(undefined);
  documents = signal<DocumentsResponse | undefined>(undefined);
  selectedServices: string[] = [];

  form = this.fb.group({
    nombres: ['', Validators.required],
    apellidos: ['', Validators.required],
    correo: ['', [Validators.required, Validators.email]],
    tipoDocumento: [''],
    numeroDocumento: [''],
    numeroCelular: [''],
    rol: ['', Validators.required],
    usuario: ['', Validators.required],
    password: ['', passwordStrengthValidator()],
    fechaNacimiento: [new Date, Validators.required],
    estado: [''],
  });

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.loadRoles();
    this.loadDocuments();
    this.isEdit = !!id;
    if (this.isEdit) {
      this.getUser(id)
    }
  }

  getUser(id: any) {
    this.http.get<any>(`${environment.apiUrl}/usuario/get/${id}`).subscribe(user => {
      this.form.patchValue({
        nombres: user.nombre,
        apellidos: user.apellido,
        correo: user.correo,
        tipoDocumento: user.tipoDocumentoCodigo,
        numeroDocumento: user.documento,
        numeroCelular: user.telefono,
        rol: user.rolId,
        usuario: user.usuario,
        fechaNacimiento: new Date(user.fechaNacimiento),
        estado: user.estadoCodigo
      });
    }
    );
  }

  toggleService(id: string) {
    const idx = this.selectedServices.indexOf(id);
    if (idx > -1) this.selectedServices.splice(idx, 1);
    else this.selectedServices.push(id);
  }

  submit() {
    const payload: User = {
      usuarioId: this.isEdit ? this.route.snapshot.params['id'] : '',
      rolId: String(this.form.value.rol),
      nombre: String(this.form.value.nombres),
      apellido: String(this.form.value.apellidos),
      tipoDocumentoCodigo: String(this.form.value.tipoDocumento),
      documento: String(this.form.value.numeroDocumento),
      telefono: String(this.form.value.numeroCelular),
      usuario: String(this.form.value.correo),
      estadoCodigo: String(this.form.value.estado),
      fechaNacimiento: this.form.value.fechaNacimiento,
      correo: String(this.form.value.correo),
      password: String(this.form.value.password)
    };
    const req = this.isEdit
      ? this.http.put(`${environment.apiUrl}/users/${this.route.snapshot.params['id']}`, payload)
      : this.http.post(`${environment.apiUrl}/users`, payload);
    req.subscribe(() => this.router.navigate(['/admin/users']));
  }

  loadRoles() {
    this.userService.loadRoles().subscribe(response => {
      this.roles.set(response)
    })
  }

  loadDocuments(){
    this.userService.loadDocuments().subscribe(response => {
      this.documents.set(response)
    })
  }

  cancel() { this.router.navigate(['/admin/users']); }
}
