# ⏳ Spec: SLA, Alertas y Mini-Dashboard (F3)

## I. Visión de Negocio (Manager/Agent)

El Manager y el Agent deben tener visibilidad inmediata sobre el cumplimiento de los tiempos objetivo (SLA). Esto incluye el cálculo de fechas de cumplimiento y una vista resumida de la salud del soporte mediante un Mini-Dashboard.

### Criterios de Aceptación (Enfoque de Negocio)
* **Cálculo de Fechas Objetivo:** Cada ticket debe mostrar fechas objetivo para Primera Respuesta y Resolución.
* **Alertas:** Los tickets que incumplan o estén en riesgo deben ser resaltados.
* **Mini-Dashboard:** Mostrar 3 KPIs clave para una lectura rápida.

## II. Decisiones Técnicas

### 1. Estrategia de Cálculo de SLA

* **Estrategia Elegida:** **Cálculo *On-Write***.
* **Justificación:** El cálculo de fechas objetivo (`firstResponseTargetAt`, `resolutionTargetAt`) debe ocurrir **inmediatamente** al crear el ticket, no en la lectura. Esto permite a los Agentes ver el tiempo restante desde el momento cero sin depender de procesos asíncronos (`jobs`).
* **Implementación (Backend):** La lógica de cálculo reside en el **`TicketService`** (o un `SlaService` auxiliar). Antes de guardar la entidad `Ticket` (`ticketRepository.save`), el servicio:
    1.  Busca la `SLA_POLICY` asociada a la `CATEGORY` seleccionada.
    2.  Calcula `TargetAt` (Tiempo de Creación + Minutos de SLA) e inyecta estos valores en el DTO/Entidad.

### 2. Implementación de Alertas y Riesgo

* **Lógica de Riesgo:** Se define un ticket como **"En Riesgo"** si el tiempo restante para el `resolutionTargetAt` es inferior al 20% del SLA total. Se define como **"Incumplido"** si la hora actual es posterior al `resolutionTargetAt` y el estado no es `RESOLVED` o `CLOSED`.
* **Visualización (Frontend):**
    * **Dashboard:** Las filas de la tabla se resaltan (ej., **fondo amarillo** para Riesgo, **fondo rojo** para Incumplido) mediante lógica condicional en el componente `TicketDashboard`.

### 3. Contrato de API para Métricas (Mini-Dashboard)

* **Ruta:** `GET /tickets/metrics` (Endpoint implementado en `TicketController`).
* **Contrato de Respuesta (Tipo `MetricsResult`):**
    ```json
    {
      "totalTicketsLast7Days": 45,
      "slaCompliancePercentage": 85.5,
      "averageResolutionTime": "4h 30m"
    }
    ```

## III. Mini-Dashboard KPIs (Requerimiento F3)

Los 3 KPIs implementados para el componente `MiniDashboard.tsx` son:

1.  **Tickets Creados (Últimos 7 Días):** Mide la carga de trabajo reciente.
2.  **% Cumplimiento SLA:** Mide la eficacia (tickets resueltos antes del `resolutionTargetAt`).
3.  **Tiempo Promedio de Resolución:** Mide la eficiencia (tiempo promedio entre `createdAt` y `RESOLVED`).