# Diseño Técnico y Propuesta Tecnológica  
## Sistema de Gestión Integral – Clínica Dental “Sonrisa Saludable”

---

# 1. Introducción

## 1.1 Propósito del documento

El presente documento define el diseño técnico formal del Sistema de Gestión Integral de la Clínica Dental “Sonrisa Saludable”.

Su objetivo es traducir los requisitos funcionales y las historias de usuario en una arquitectura técnica coherente, implementable y alineada con estándares académicos y profesionales.

Este documento sirve como:

- Base de diseño del sistema.
- Referencia para desarrollo.
- Soporte para pruebas técnicas.
- Marco para mantenimiento y evolución futura.

---

## 1.2 Alcance del diseño técnico

El diseño contempla:

- Arquitectura general del sistema.
- Stack tecnológico implementado.
- Diseño del frontend.
- Diseño del backend.
- Modelo de datos.
- Seguridad técnica.
- Estrategia de pruebas.
- Rendimiento.
- Infraestructura.
- Mantenibilidad y evolución.

---

# 2. Arquitectura del Sistema

## 2.1 Enfoque arquitectónico adoptado

Se ha implementado una **arquitectura monolítica modular en tres capas**, adecuada para:

- Equipo reducido.
- Volumen moderado de usuarios.
- Necesidad de simplicidad y mantenibilidad.

No se adopta arquitectura de microservicios debido a:

- Complejidad innecesaria.
- Sobrecoste operativo.
- Alcance limitado del proyecto.

---

## 2.2 Arquitectura en tres capas

```text
[ Frontend SPA (React) ]
            |
        HTTPS REST
            |
[ Backend API (Node.js + Express) ]
            |
        Prisma ORM
            |
[ Base de Datos Relacional ]
``` 

---

## 2.3 Principios de diseño aplicados

- Separación clara de responsabilidades.
- Modularización por dominio.
- Seguridad por diseño.
- Validaciones en capa de servicio.
- Uso de transacciones en operaciones críticas.
- Eliminación lógica (soft delete).
- Arquitectura extensible.

---

# 3. Stack Tecnológico Implementado

## 3.1 Backend

- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL (configurable)
- SQLite (entorno de desarrollo)
- JWT (autenticación)
- bcrypt (hash de contraseñas)
- Jest (testing unitario)

### Justificación técnica

- Express permite arquitectura modular ligera.
- Prisma facilita modelado de datos tipado.
- TypeScript mejora mantenibilidad.
- JWT es estándar en autenticación stateless.
- SQLite simplifica entorno de desarrollo local.

---

## 3.2 Frontend

- React 18
- Vite
- TypeScript
- React Router
- Axios

### Justificación

- SPA moderna y reactiva.
- Separación clara entre cliente y servidor.
- Desarrollo rápido y mantenible.

---

# 4. Diseño del Backend

## 4.1 Estructura del proyecto

```text
backend/src
  app.ts
  server.ts
  config/
  middlewares/
  modules/
      auth/
      patient/
      professional/
      appointment/
      clinical-record/
      treatment/
      budget/
      invoice/
      reporting/
  utils/
```

---

## 4.2 Organización interna por módulo

Cada módulo sigue la estructura:

- routes
- controller
- service

### Responsabilidades

- **Routes:** Definición de endpoints.
- **Controller:** Gestión HTTP.
- **Service:** Lógica de negocio y validaciones.
- **Prisma:** Acceso a datos.

---

## 4.3 Validaciones críticas implementadas

- Validación de solapamiento de citas.
- Validación de paciente único en presupuestos generados desde tratamientos.
- Validación de pago excesivo en facturación.
- Restricción de acceso por rol.
- Soft delete en pacientes.

---

## 4.4 Transacciones

Operaciones críticas (ej. generación de presupuesto desde tratamientos) utilizan:

```ts
prisma.$transaction()
```

Esto garantiza consistencia e integridad de datos.

---

# 5. Diseño de la Base de Datos

## 5.1 Entidades principales

- users
- roles
- patients
- professionals
- appointments
- clinical_records
- treatments
- budgets
- invoices
- payments
- documents
- audit_logs

---

## 5.2 Relaciones clave

- Patient 1:N Appointments
- Patient 1:N ClinicalRecords
- Patient 1:N Treatments
- Treatment 1:1 Budget
- Budget 1:N Invoices
- Invoice 1:N Payments
- User N:1 Role

---

## 5.3 Integridad y control

- Claves primarias UUID.
- Relaciones con integridad referencial.
- Soft delete en entidades sensibles.
- Índices en campos de búsqueda frecuentes.

---

# 6. Seguridad Técnica

## 6.1 Autenticación

- JWT con expiración.
- Validación de token en middleware.
- Hash de contraseñas con bcrypt.

---

## 6.2 Autorización

Modelo RBAC con roles:

- ADMIN
- ODONTOLOGO
- HIGIENISTA
- DIRECCION

Control implementado mediante middleware `authorize`.

---

## 6.3 Protección adicional

- HTTPS obligatorio.
- Validación de inputs.
- Separación de permisos.
- Logs básicos de aplicación.

---

# 7. Estrategia de Pruebas Técnicas

## 7.1 Testing implementado

Se han desarrollado pruebas unitarias en la capa service utilizando Jest.

Servicios cubiertos:

- AuthService
- AppointmentService
- InvoiceService
- BudgetService
- TreatmentService

---

## 7.2 Enfoque de pruebas

- Mocking de Prisma.
- Validación de reglas de negocio.
- Validación de escenarios de error.
- Pruebas independientes del framework HTTP.

---

# 8. Rendimiento y Escalabilidad

## 8.1 Requisitos

- Tiempo de respuesta inferior a 2 segundos.
- Soporte para 10-15 usuarios concurrentes.

---

## 8.2 Estrategias aplicadas

- Paginación en listados.
- Índices en base de datos.
- Separación de responsabilidades.
- Consultas optimizadas mediante Prisma.

---

# 9. Infraestructura y Despliegue

## 9.1 Entornos

- Desarrollo (SQLite).
- Producción (PostgreSQL).

---

## 9.2 Configuración

- Variables de entorno.
- Migraciones gestionadas con Prisma.
- Separación clara entre configuración y código.

---

## 9.3 Evolución futura

- Dockerización.
- CI/CD.
- Monitorización avanzada.
- Portal del paciente.
- Integraciones externas.

---

# 10. Mantenibilidad

El sistema presenta:

- Arquitectura modular.
- Código tipado.
- Separación clara de capas.
- Documentación alineada con implementación.
- Testing unitario en lógica crítica.

Esto facilita:

- Evolución incremental.
- Incorporación de nuevos desarrolladores.
- Refactorización controlada.

---

# 11. Conclusión

El diseño técnico implementado:

- Está alineado con los requisitos funcionales.
- Cumple principios de simplicidad y modularidad.
- Incorpora seguridad básica adecuada.
- Garantiza integridad mediante transacciones.
- Permite evolución progresiva sin rediseño radical.

El sistema constituye una base sólida para una futura ampliación hacia una solución empresarial completa.
