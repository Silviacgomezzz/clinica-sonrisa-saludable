# Historias de Usuario  
## Sistema de Gestión Integral – Clínica Dental “Sonrisa Saludable”

---

# 1. Introducción

## 1.1 Propósito del documento

El presente documento define de manera estructurada y formal el conjunto de Historias de Usuario correspondientes al Sistema de Gestión Integral de la Clínica Dental “Sonrisa Saludable”.

Este documento sirve como:

- Base para la construcción y priorización del backlog.
- Referencia para planificación iterativa.
- Entrada para el diseño técnico.
- Soporte para la implementación.
- Fuente para la elaboración de casos de prueba.
- Elemento de validación con stakeholders del negocio.

---

## 1.2 Contexto del Proyecto

La Clínica Dental “Sonrisa Saludable” es un centro privado con:

- 4 odontólogos
- 3 higienistas
- 2 personas administrativas
- Aproximadamente 1.200 pacientes activos anuales

Problemas actuales identificados:

- Gestión manual de agendas
- Uso de hojas de cálculo dispersas
- Información clínica en archivos físicos
- Falta de trazabilidad
- Dificultad en control financiero
- Ausencia de indicadores consolidados para dirección

El sistema propuesto digitaliza y centraliza la gestión clínica y administrativa.

---

## 1.3 Alcance funcional cubierto

Las historias desarrolladas cubren los siguientes módulos:

- Gestión de Pacientes
- Agenda y Citas
- Historia Clínica
- Tratamientos
- Presupuestos
- Facturación y Pagos
- Gestión Documental
- Usuarios y Roles
- Trazabilidad
- Reporting

---

# 2. Actores del Sistema

| Actor | Descripción | Permisos principales |
|--------|------------|----------------------|
| Administración | Personal administrativo | Gestión de pacientes, citas, facturación |
| Odontólogo | Profesional clínico | Historia clínica, tratamientos |
| Higienista | Personal clínico auxiliar | Evolución clínica |
| Dirección | Gestión estratégica | Reporting financiero |
| Administrador del sistema | Gestión técnica | Usuarios y roles |

---

# 3. Historias de Usuario Detalladas

---

# MÓDULO: Gestión de Pacientes

## HU-01 Alta de paciente

**Como** personal de administración  
**Quiero** registrar un nuevo paciente  
**Para** poder asignarle citas, tratamientos y facturación

### Criterios de aceptación
- DNI obligatorio y único.
- Validación de campos obligatorios.
- Registro inmediato disponible para operaciones.
- Registro marcado como activo por defecto.

### Reglas de negocio asociadas
- No se permite duplicidad de DNI.
- No se elimina físicamente el paciente (soft delete).

### Impacto en el sistema
- Inserción en base de datos.
- Disponible para citas y tratamientos.

---

## HU-02 Consulta de ficha completa

**Como** usuario autorizado  
**Quiero** visualizar la ficha completa del paciente  
**Para** consultar información clínica y administrativa

### Criterios
- Acceso restringido por rol.
- Información organizada por secciones:
  - Datos personales
  - Historial clínico
  - Tratamientos
  - Presupuestos
  - Facturas

---

## HU-03 Modificación de paciente

**Como** administración  
**Quiero** editar datos del paciente  
**Para** mantener información actualizada

### Criterios
- Registro de modificación en auditoría.
- Validación de campos obligatorios.
- Solo roles autorizados pueden editar.

---

## HU-04 Desactivación lógica

**Como** administración  
**Quiero** desactivar un paciente  
**Para** impedir nuevas citas manteniendo histórico

### Criterios
- No permite nuevas citas.
- No elimina datos históricos.
- Estado del paciente actualizado a inactivo.

---

# MÓDULO: Agenda y Citas

## HU-06 Registro de cita

**Como** administración  
**Quiero** programar una cita  
**Para** organizar la agenda del profesional

### Criterios de aceptación
- Debe estar asociada a paciente y profesional.
- Validación automática de solapamiento.
- Fecha y hora obligatorias.

### Reglas de negocio
- Un profesional no puede tener dos citas superpuestas.
- La duración mínima es configurable.

---

## HU-07 Consulta de agenda diaria

**Como** odontólogo  
**Quiero** consultar mi agenda diaria  
**Para** planificar mi jornada

### Criterios
- Solo se muestran citas del profesional autenticado.
- Orden cronológico.
- Visualización clara por bloques horarios.

---

## HU-08 Reprogramación de cita

**Como** administración  
**Quiero** modificar fecha y hora  
**Para** adaptarme a cambios del paciente

### Criterios
- Validación de disponibilidad.
- Registro en trazabilidad.
- Notificación visual de éxito.

---

# MÓDULO: Historia Clínica

## HU-11 Acceso a historial clínico

**Como** odontólogo  
**Quiero** acceder al historial  
**Para** revisar antecedentes antes de tratar al paciente

### Criterios
- Orden cronológico descendente.
- Solo personal clínico autorizado.
- No visible para administración sin permisos clínicos.

---

## HU-12 Registro de anotación clínica

**Como** profesional clínico  
**Quiero** registrar evolución  
**Para** documentar la consulta

### Criterios
- Fecha automática.
- Usuario asociado automáticamente.
- No editable sin trazabilidad.

---

# MÓDULO: Tratamientos

## HU-14 Alta de tratamiento

**Como** odontólogo  
**Quiero** registrar un tratamiento  
**Para** planificar intervención clínica

### Criterios
- Asociado a paciente.
- Estado inicial: pendiente.
- Coste obligatorio.

---

## HU-15 Actualización de estado

Estados posibles:
- Pendiente
- En curso
- Finalizado
- Cancelado

---

# MÓDULO: Presupuestos

## HU-17 Generación de presupuesto

**Como** administración  
**Quiero** generar presupuesto  
**Para** informar al paciente del coste total

### Criterios
- Puede generarse manualmente.
- Puede generarse automáticamente desde tratamientos.
- Total calculado automáticamente.
- Validación de paciente único en tratamientos agrupados.

### Regla técnica implementada
Uso de transacción (`$transaction`) para garantizar consistencia.

---

# MÓDULO: Facturación y Pagos

## HU-19 Emisión de factura

**Como** administración  
**Quiero** emitir factura  
**Para** formalizar cobro

### Criterios
- Asociada a tratamiento o presupuesto aprobado.
- Cálculo automático del importe.

---

## HU-20 Registro de pago

**Como** administración  
**Quiero** registrar pago parcial o total  
**Para** actualizar deuda pendiente

### Criterios
- No permite pagar más del total.
- Actualiza automáticamente importe pendiente.
- Permite múltiples pagos parciales.

---

# MÓDULO: Reporting

## HU-28 Indicadores financieros

**Como** dirección  
**Quiero** visualizar indicadores  
**Para** tomar decisiones estratégicas

### Indicadores incluidos
- Total facturado
- Total cobrado
- Pendiente global
- Pacientes activos
- Ocupación por profesional

---

# 4. Priorización Global

| ID | Nombre | Módulo | Prioridad |
|----|--------|--------|-----------|
| HU-01 | Alta paciente | Pacientes | Alta |
| HU-06 | Registro cita | Agenda | Alta |
| HU-11 | Acceso historial | Historia clínica | Alta |
| HU-14 | Alta tratamiento | Tratamientos | Alta |
| HU-19 | Emisión factura | Facturación | Alta |
| HU-28 | Indicadores | Reporting | Media |

---

# 5. Relación con Implementación Técnica

Las historias han sido implementadas en el sistema con:

- Validaciones en capa service.
- Control de acceso por middleware.
- Uso de transacciones en operaciones críticas.
- Testing unitario en servicios clave.
- Separación modular por dominio.

---

# 6. Conclusión

El conjunto de historias de usuario cubre integralmente las necesidades funcionales de la clínica, asegurando:

- Coherencia con análisis funcional.
- Trazabilidad de requisitos.
- Base sólida para implementación incremental.
- Validación clara mediante criterios de aceptación.

Este documento representa la visión funcional completa del sistema desarrollado.
