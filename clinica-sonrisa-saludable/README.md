# 🦷 Sistema de Gestión Integral – Clínica Dental Sonrisa Saludable

Proyecto Full Stack desarrollado como MVP empresarial para la gestión integral de una clínica dental privada.

Incluye backend modular con arquitectura limpia, autenticación segura, lógica clínica y financiera completa, testing unitario y frontend funcional preparado para ampliación.

---

# 📌 1. Descripción del Proyecto

El sistema permite gestionar de forma integral:

- ✅ Usuarios y roles
- ✅ Pacientes
- ✅ Profesionales
- ✅ Citas (con validación real de solapamiento)
- ✅ Historial clínico
- ✅ Tratamientos
- ✅ Presupuestos (manuales y automáticos)
- ✅ Facturas
- ✅ Pagos parciales con control de deuda
- ✅ Reporting financiero y operativo

El objetivo es simular un entorno empresarial real con separación clara de responsabilidades, lógica de negocio validada y arquitectura extensible.

---

# 🏗️ 2. Arquitectura

Arquitectura implementada:

**Monolito modular cliente-servidor**

```
Frontend (React + Vite)
        ⬇
Backend (Node.js + Express + TypeScript + Prisma)
        ⬇
Base de datos (PostgreSQL / SQLite en desarrollo)
```

### Principios aplicados

- Arquitectura modular por dominio
- Separación por capas (routes / controller / service)
- Lógica de negocio en capa service
- ORM desacoplado (Prisma)
- Validaciones reales de negocio
- Transacciones en operaciones críticas
- Seguridad basada en JWT
- Autorización por roles

---

# 🛠️ 3. Stack Tecnológico

## 🔹 Backend

- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL (entorno productivo)
- SQLite (entorno desarrollo)
- JWT (jsonwebtoken)
- bcrypt
- Helmet
- CORS
- Morgan
- Jest (testing unitario)

## 🔹 Frontend

- React 18
- Vite
- TypeScript
- React Router v6
- Axios

---

# 📂 4. Estructura del Proyecto

```
clinica-sonrisa-saludable/
│
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   └── dev.db (SQLite desarrollo)
│   ├── src/
│   │   ├── app.ts
│   │   ├── server.ts
│   │   ├── config/
│   │   ├── middlewares/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── patient/
│   │   │   ├── professional/
│   │   │   ├── appointment/
│   │   │   ├── clinical-record/
│   │   │   ├── treatment/
│   │   │   ├── budget/
│   │   │   ├── invoice/
│   │   │   └── reporting/
│   │   └── utils/
│   ├── jest.config.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
└── README.md
```

---

# 🔐 5. Seguridad

El sistema implementa:

- ✅ Autenticación JWT
- ✅ Hash seguro de contraseñas con bcrypt
- ✅ Middleware `authenticate`
- ✅ Middleware `authorize`
- ✅ Control de acceso por roles:
  - ADMIN
  - ODONTOLOGO
  - HIGIENISTA
  - DIRECCION

---

# 🧠 6. Lógica de Negocio Implementada

## 📅 Citas
- Validación real de solapamiento por profesional
- Consulta por profesional y paciente

## 💰 Presupuestos
- Creación manual
- Generación automática desde tratamientos
- Validación de paciente único
- Cálculo automático del total
- Aprobación
- Uso de transacciones Prisma (`$transaction`)

## 🧾 Facturas
- Generación manual o desde presupuesto aprobado
- Registro de pagos parciales
- Validación de pago excesivo
- Cálculo automático de deuda pendiente

## 📊 Reporting
- Total facturado
- Total cobrado
- Pendiente global
- Pacientes activos
- Citas por profesional

---

# 🧪 7. Testing

Testing unitario implementado con Jest en la capa service.

Servicios cubiertos:

- ✅ AuthService
- ✅ AppointmentService
- ✅ InvoiceService
- ✅ BudgetService
- ✅ TreatmentService

Ejecutar tests:

```bash
cd backend
npx jest
```

---

# 🗄️ 8. Base de Datos

El sistema soporta:

- **PostgreSQL** (configuración productiva)
- **SQLite** (desarrollo local mediante `dev.db`)

La configuración se gestiona mediante la variable de entorno:

```
DATABASE_URL
```

Migraciones gestionadas con:

```bash
npx prisma migrate dev
```

---

# 🚀 9. Instalación y Ejecución

## 🔹 Backend

```bash
cd clinica-sonrisa-saludable/backend
npm install
```

Crear archivo `.env`:

```
DATABASE_URL="file:./prisma/dev.db"
JWT_SECRET="supersecret"
PORT=4000
```

Migrar base de datos:

```bash
npx prisma migrate dev
```

Ejecutar:

```bash
npm run dev
```

Disponible en:

```
http://localhost:4000
```

---

## 🔹 Frontend

```bash
cd clinica-sonrisa-saludable/frontend
npm install
npm run dev
```

Disponible en:

```
http://localhost:5173
```

---

# 📡 10. Endpoints Principales

## 🔐 Autenticación
```
POST /api/auth/login
```

## 👤 Pacientes
```
GET    /api/patients
POST   /api/patients
PATCH  /api/patients/:id
DELETE /api/patients/:id
```

## 📅 Citas
```
POST /api/appointments
GET  /api/appointments
```

## 📄 Historial Clínico
```
POST /api/clinical-records
GET  /api/clinical-records?patientId=...
```

## 🦷 Tratamientos
```
POST /api/treatments
GET  /api/treatments?patientId=...
```

## 💰 Presupuestos
```
POST  /api/budgets
POST  /api/budgets/from-treatments
PATCH /api/budgets/:id/approve
GET   /api/budgets?patientId=...
```

## 🧾 Facturas y Pagos
```
POST /api/invoices
POST /api/invoices/:id/payments
GET  /api/invoices/:id/status
```

## 📊 Reporting
```
GET /api/reporting/financial-summary
GET /api/reporting/active-patients
GET /api/reporting/appointments-by-professional
```

---

# 📈 11. Estado Final del Proyecto

✅ Backend completo funcional  
✅ Seguridad implementada  
✅ Validaciones reales de negocio  
✅ Transacciones en operaciones críticas  
✅ Reporting agregado  
✅ Frontend funcional  
✅ Testing unitario implementado  
✅ Arquitectura modular extensible  
✅ Proyecto listo para GitHub  

---

# 👨‍💻 12. Conclusión

Este proyecto representa un MVP empresarial completo con arquitectura profesional, separación por capas, lógica de negocio validada y testing unitario.

Preparado para ampliaciones futuras como:

- Portal del paciente
- Dockerización
- CI/CD
- Dashboard avanzado
- Auditoría completa

---

**Proyecto finalizado como demostración profesional de desarrollo Full Stack empresarial.**
