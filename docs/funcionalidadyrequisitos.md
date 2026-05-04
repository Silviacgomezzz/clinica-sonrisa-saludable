# Análisis Funcional y de Requisitos  
## Sistema de Gestión Integral – Clínica Dental “Sonrisa Saludable”

---

# 1. Introducción

## 1.1 Objetivo del documento

El presente documento define el análisis funcional y los requisitos del Sistema de Gestión Integral para la Clínica Dental “Sonrisa Saludable”.

Su finalidad es establecer de manera estructurada:

- Las necesidades del negocio.
- Los requisitos funcionales.
- Los requisitos no funcionales.
- Las reglas de negocio.
- El alcance real del sistema implementado.

Este documento sirve como base para:

- Elaboración de historias de usuario.
- Diseño técnico.
- Desarrollo.
- Planificación de pruebas.
- Validación con stakeholders.

---

## 1.2 Alcance del sistema implementado

El sistema desarrollado cubre:

- Gestión centralizada de pacientes.
- Gestión de citas con validación de solapamientos.
- Historia clínica digital.
- Seguimiento de tratamientos.
- Generación de presupuestos.
- Emisión de facturas.
- Registro de pagos parciales.
- Reporting financiero básico.
- Gestión de usuarios y roles.
- Eliminación lógica de registros.
- Control de acceso basado en roles (RBAC).

---

# 2. Contexto del Negocio

La Clínica Dental “Sonrisa Saludable” cuenta con:

- 4 odontólogos.
- 3 higienistas.
- 2 administrativos.
- ~1.200 pacientes activos anuales.

Problemas detectados:

- Uso de agendas manuales.
- Historias clínicas en papel.
- Falta de trazabilidad.
- Errores de solapamiento de citas.
- Control financiero poco estructurado.
- Ausencia de indicadores consolidados.

El sistema propuesto digitaliza y centraliza estos procesos.

---

# 3. Stakeholders

| Stakeholder | Rol | Intereses |
|-------------|------|-----------|
| Dirección | Sponsor | Control financiero e indicadores |
| Administración | Usuario operativo | Agilidad en citas y facturación |
| Odontólogos | Usuario clínico | Acceso rápido a historial |
| Higienistas | Usuario clínico | Registro de evolución |
| Pacientes | Beneficiarios indirectos | Mejor organización y puntualidad |

---

# 4. Alcance del Proyecto

## 4.1 Incluido en esta versión

- Sistema web SPA.
- API REST.
- Base de datos relacional.
- Gestión integral de pacientes.
- Validación automática de solapamientos.
- Registro clínico cronológico.
- Presupuestos manuales y automáticos.
- Facturación con pagos parciales.
- Indicadores básicos de facturación y ocupación.

---

## 4.2 Fuera de alcance (Fase actual)

- Integración con aseguradoras.
- Portal del paciente.
- Recordatorios automáticos.
- Integraciones contables externas.
- Firma digital avanzada.

---

# 5. Requisitos Funcionales

---

## RF-01 Gestión centralizada de pacientes

**Descripción:**  
Permitir alta, consulta, modificación y desactivación lógica de pacientes.

**Criterios implementados:**
- Unicidad por DNI.
- Eliminación lógica (soft delete).
- Validación de campos obligatorios.
- Búsqueda por nombre, teléfono o DNI.

---

## RF-02 Gestión de citas

**Descripción:**  
Crear, modificar y cancelar citas asociadas a paciente y profesional.

**Reglas implementadas:**
- No permitir solapamientos por profesional.
- Validación obligatoria de paciente y profesional.
- Registro cronológico.
- Reprogramación validando disponibilidad.

---

## RF-03 Consulta de agenda

- Visualización por profesional.
- Orden cronológico.
- Consulta diaria y general.

---

## RF-04 Historia clínica digital

- Registro cronológico.
- Solo editable por personal clínico.
- Fecha y usuario automáticos.
- No eliminación física.

---

## RF-05 Seguimiento de tratamientos

- Registro de tratamiento por paciente.
- Estados: pendiente, en curso, finalizado, cancelado.
- Asociable a presupuesto.

---

## RF-06 Gestión de presupuestos

- Creación manual.
- Generación automática desde tratamientos.
- Cálculo automático de importe total.
- Validación de paciente único.
- Uso de transacción para consistencia.

---

## RF-07 Facturación y pagos

- Emisión de factura.
- Registro de pagos parciales.
- Validación de pago excesivo.
- Cálculo automático de importe pendiente.

---

## RF-08 Gestión documental

- Asociación de documentos a pacientes.
- Consulta estructurada.

---

## RF-09 Gestión de usuarios y roles

- Creación de usuarios.
- Asignación de roles.
- Control de acceso por middleware.

---

## RF-10 Trazabilidad

- Registro de modificaciones relevantes.
- Uso de logs básicos.

---

## RF-11 Búsquedas avanzadas

- Búsqueda parcial por nombre.
- Búsqueda por DNI.
- Búsqueda por teléfono.

---

## RF-12 Reporting básico

Indicadores implementados:

- Total facturado.
- Total cobrado.
- Pendiente global.
- Pacientes activos.
- Citas por profesional.

---

# 6. Requisitos No Funcionales

---

## RNF-01 Usabilidad

- Interfaz clara.
- Formularios simples.
- Navegación modular.

---

## RNF-02 Rendimiento

- Tiempo de respuesta < 2 segundos.
- Soporte para 10-15 usuarios concurrentes.

---

## RNF-03 Seguridad

- HTTPS obligatorio.
- JWT con expiración.
- Hash bcrypt.
- Control de roles.

---

## RNF-04 Confidencialidad

- Acceso restringido a datos clínicos.
- Separación por roles.
- Eliminación lógica de registros sensibles.

---

## RNF-05 Mantenibilidad

- Arquitectura modular.
- TypeScript.
- Separación por capas.
- Testing unitario en lógica crítica.

---

## RNF-06 Integridad de datos

- Uso de transacciones Prisma.
- Relaciones con integridad referencial.
- Validaciones en capa service.

---

# 7. Reglas de Negocio

- RN-01: Toda cita debe asociarse a paciente y profesional.
- RN-02: No puede haber solapamientos.
- RN-03: Historia clínica solo editable por personal clínico.
- RN-04: Cancelaciones quedan registradas.
- RN-05: Presupuesto debe vincularse a paciente.
- RN-06: No se permite pago superior al total.
- RN-07: Eliminación lógica obligatoria en pacientes.

---

# 8. Priorización Funcional

| Módulo | Prioridad | Estado |
|--------|-----------|--------|
| Pacientes | Alta | Implementado |
| Agenda | Alta | Implementado |
| Historia clínica | Alta | Implementado |
| Tratamientos | Alta | Implementado |
| Presupuestos | Media | Implementado |
| Facturación | Alta | Implementado |
| Reporting | Media | Implementado |

---

# 9. Conclusión

El análisis funcional refleja fielmente el sistema implementado.

Se ha conseguido:

- Centralización de la información.
- Eliminación de solapamientos.
- Digitalización clínica.
- Control financiero estructurado.
- Indicadores básicos estratégicos.
- Seguridad por roles.
- Integridad de datos mediante transacciones.

El sistema constituye una base sólida y coherente para futuras ampliaciones sin necesidad de rediseño estructural.
