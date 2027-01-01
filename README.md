# 🎓 Sistema de Gestión de Matrículas (Frontend)

Aplicación web administrativa desarrollada con Angular y Tailwind CSS para gestionar de forma centralizada estudiantes, materias y matrículas en una institución educativa.

![Frontend](https://img.shields.io/badge/Frontend-3b82f6?style=flat-square)
![Angular](https://img.shields.io/badge/Angular-20.1-DD0031?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

---

## 🖼️ Vista previa

<p>
  <img src="https://github.com/user-attachments/assets/bbdd66bc-4b04-4e1c-871d-6c72b413030d" alt="Vista principal del Sistema de Gestión de Matrículas" width="49%" />
  <img src="https://github.com/user-attachments/assets/01f455cd-ac61-4bc8-b365-82853109f533" alt="Panel administrativo de gestión de registros" width="49%" />
</p>

## ✨ Características principales

- **Dashboard de estudiantes**: Operaciones CRUD completas (crear, listar, consultar detalle por ID, actualizar y eliminar) sobre el registro estudiantil.
- **Dashboard de materias**: Administración integral del catálogo de asignaturas con vista de listado y detalle individual.
- **Dashboard de matrículas**: Gestión completa de inscripciones vinculando estudiantes y materias.
- **Autenticación y protección de rutas**: Control de acceso mediante `AuthGuard` y `NoAuthGuard`, autenticación por token Bearer y soporte para sesión de invitado (`guest`).
- **Carga diferida de vistas**: Enrutamiento con `loadComponent` para componentes standalone de Angular 20.
- **Interfaz moderna y analítica**: Estilizado con Tailwind CSS v4 y métricas integradas con Vercel Analytics y Speed Insights.

## 🛠️ Stack tecnológico

| Tecnología | Uso / Versión |
| --- | --- |
| **Angular** | Framework frontend standalone (`^20.1.7`, CLI `^20.1.6`) |
| **TypeScript** | Lenguaje principal (`~5.8.3`) |
| **Tailwind CSS** | Estilos utilitarios (`^4.1.11`, `@tailwindcss/postcss`) |
| **RxJS** | Programación reactiva (`~7.8.2`) |
| **Angular CDK** | Utilidades de interfaz (`^20.1.5`) |
| **Vercel Analytics & Speed Insights** | Telemetría y rendimiento web (`^1.5.0` / `^1.2.0`) |
| **Karma & Jasmine** | Pruebas unitarias (`~6.4.4` / `~5.9.0`) |

## 🏗️ Arquitectura y estructura

```text
frontend-student-enrollment/
├── public/                              # Recursos estáticos públicos
├── src/
│   ├── app/
│   │   ├── components/                  # Componentes reutilizables de UI
│   │   ├── constants/                   # Constantes y configuraciones de tablas/formularios
│   │   ├── guards/                      # AuthGuard y NoAuthGuard para rutas protegidas
│   │   ├── interfaces/                  # Modelos e interfaces TypeScript
│   │   ├── layouts/                     # Plantillas de layout (auth y admin)
│   │   ├── pages/
│   │   │   ├── auth/                    # Vista de inicio de sesión
│   │   │   └── admin/                   # Dashboards y vistas de detalle (estudiantes, materias, matrículas)
│   │   ├── services/                    # Servicios HTTP para consumo de la API RESTful
│   │   ├── app.component.ts             # Componente raíz
│   │   ├── app.config.ts                # Configuración de providers de Angular
│   │   └── app.routes.ts                # Definición de rutas con lazy loading
│   ├── environments/
│   │   └── environment.ts               # Configuración de BACKEND_URL y cabeceras HTTP
│   ├── tests/                           # Archivos de pruebas
│   ├── index.html                       # Documento HTML base
│   ├── main.ts                          # Bootstrap de la aplicación
│   └── styles.css                       # Hoja de estilos global (Tailwind CSS)
├── angular.json                         # Configuración del workspace de Angular
└── package.json                         # Scripts y dependencias
```

## 🔐 Variables de entorno

La conexión con el backend se configura en el archivo `src/environments/environment.ts`:

| Constante | Descripción | Ejemplo |
| --- | --- | --- |
| `BACKEND_URL` | URL base de la API RESTful del sistema de matrículas | `http://localhost:8080/api/v1` |

## 🚀 Instalación y ejecución local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/JohnMata0427/frontend-student-enrollment.git
   cd frontend-student-enrollment
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar la URL del backend (opcional):**
   - Por defecto, `src/environments/environment.ts` apunta a la API desplegada. Si ejecutas el backend localmente, actualiza `BACKEND_URL` a `http://localhost:8080/api/v1`.

4. **Ejecutar el servidor de desarrollo:**
   ```bash
   npm run dev
   # o con HMR habilitado:
   npm start
   ```

5. **Compilar para producción o ejecutar pruebas:**
   ```bash
   # Build de producción
   npm run build

   # Pruebas unitarias
   npm test
   ```

## 🔗 Proyectos relacionados

- [backend-student-enrollment](https://github.com/JohnMata0427/backend-student-enrollment) — API RESTful en Java, Spring Boot, PostgreSQL, JWT y OpenAPI/Swagger que respalda esta aplicación.

---

## 👤 Autor

- **John Mata** — [@JohnMata0427](https://github.com/JohnMata0427)

## 📄 Licencia

Este proyecto está bajo la licencia **BSD 2-Clause**. Consulta el archivo [LICENSE](LICENSE) para más detalles.
