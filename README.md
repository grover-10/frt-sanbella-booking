# Sanbella Booking — Reserva de citas
> Angular 21 + tailwind 4

## Instalación y ejecución

### 1. Instalar dependencias
```bash
npm install
```

### 2. Instalar Angular CLI (si no está instalado)
```bash
npm install -g @angular/cli
```

### 3. Ejecutar en el navegador
```bash
ng serve
```

La app se ejecutará en `http://localhost:4200`

### 4. Build para producción
```bash
ng build --prod
```

---

## Estructura del proyecto

```
src/
├── app/
│   ├── core/
│   │   ├── guards/                 # Route guards
│   │   ├── interceptors/           # HTTP interceptors
│   │   ├── models/                 # Interfaces y tipos globales
│   │   ├── services/               # Servicios singleton/globales
│   │   └── utils/                  # Helpers y utilidades
│   │
│   ├── features/
│   │   ├── admin/                  # Módulo administración
│   │   ├── auth/                   # Login
│   │   └── booking/                # Flujo de reservas
│   │
│   ├── shared/
│   │   └── components/
│   │       ├── calendar/           # Componente calendario
│   │       ├── specialist-select/  # Selector de especialistas
│   │       └── time-picker/        # Selector de horarios
│
├── styles.css                      # Estilos globales + Tailwind
└── main.ts                         # Bootstrap Angular
```

## Pantallas

| Ruta | Pantalla |
|---|---|
| `/auth/login` | Inicio de sesión |
| `/booking/new` | Flujo de reservas |
| `/admin/users` | Lista de usuarios |
| `/admin/users/new` | Creación de usuarios |
| `/admin/users/edit/:id` | Edición de usuarios |


## Tecnologías
- **Angular 21** — Framework frontend
- **Signal** — Observables para el servicio de datos
- **Tailwind** — Estilos 
