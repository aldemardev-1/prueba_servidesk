# 🎨 UI/UX Style Guide y Justificación de Inspiración

## I. Principios de Diseño

El objetivo principal de la interfaz de ServiceDesk Pro es ofrecer una experiencia **Estética, Clara y Moderna** que equilibre la funcionalidad requerida por el Agente y la simplicidad para el Solicitante.

Nos inspiramos en las interfaces de aplicaciones B2B modernas, como **Vercel's Dashboard** o **Stripe's Dashboard** (sitios de referencia de complejidad media), que logran densidad de información sin saturación visual.

## II. Inspiración y Componentes (Shadcn/UI)

Adoptamos el enfoque de diseño de **Shadcn/UI** (construido sobre Radix y Tailwind CSS) por las siguientes razones:

1.  **Estética Limpia y Consistente:** Proporciona componentes con una estética minimalista, moderna, y con un uso limpio de bordes redondeados y sombras sutiles.
2.  **Accesibilidad Básica (Criterio 6):** Los componentes base de Radix/Shadcn ya están optimizados para la accesibilidad (teclado, foco, roles ARIA), lo que cumple con el requisito básico de accesibilidad.
3.  **Flexibilidad de Tailwind:** Permite modificar rápidamente el contraste (como se hizo con los inputs/textareas) y el *layout* sin luchar contra sistemas de diseño complejos.

## III. Elementos de Diseño Clave

| Elemento | Justificación | Aplicación en ServiceDesk Pro |
| :--- | :--- | :--- |
| **Tipografía** | Se utiliza una fuente Sans-serif limpia y moderna (ej., Inter o similar a la fuente predeterminada de Tailwind) para garantizar legibilidad en diferentes escalas visuales. | **Lectura Clara:** La escala se mantiene legible en la tabla del dashboard, priorizando el contenido funcional. |
| **Paleta de Color** | Dominio de tonos grises y blancos. El color se reserva para el **Feedback Operacional** (estados y prioridades). | **Funcionalidad:** Los colores se usan exclusivamente en los *Badges* interactivos (rojo/urgente, verde/resuelto, amarillo/pendiente) para comunicación rápida del estado del ticket. |
| **Layout y Densidad** | Uso de **Cardas** (`Card` component) y **espaciados generosos** para agrupar información relacionada (ej., Metadatos del ticket, Comentarios, Descripción). | **Dashboard:** Uso de tabla con densidad media para mostrar 5-6 columnas operacionales, minimizando la necesidad de desplazamiento horizontal. |
| **Componentes de Interacción** | Se prioriza el uso de componentes de Shadcn como `Select` y `Button` para todas las acciones operativas. | **Interactividad:** La acción de cambiar el estado o la prioridad se realiza directamente en el dashboard mediante un **Select en línea** (`TicketStatusBadge`), optimizando el flujo de trabajo del Agente. |

## IV. Responsive Design (Criterio 6)

El enfoque principal del MVP está en el escritorio (Agente/Manager), pero se implementó un *responsive design* básico utilizando las utilidades de Tailwind:

* **Páginas Principales:** El `TicketDashboard` utiliza una rejilla adaptable (ej., `grid-cols-1 lg:grid-cols-3`) para reorganizar las tarjetas en *viewport* más pequeños.
* **Controles:** Componentes como `Button` y `Input` se extienden al 100% del ancho en vistas móviles para una mejor pulsación.
* **Diagrama ERD:** Se implementó en **Mermaid** para que el diagrama de base de datos (`DB_SCHEMA.md`) pueda renderizarse de forma responsiva en la mayoría de los visores de Markdown (GitHub/VSCode).