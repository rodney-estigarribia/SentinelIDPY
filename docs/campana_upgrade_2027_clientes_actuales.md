# SOP y Playbook: Campaña "Upgrade 2027 Clientes Actuales"
### Modernización a Elementor Pro, Web Lista para IA y Unificación a Enero
**Impulsos Digitales / SentinelIDPY**  
*Documento de Procedimiento Operativo Estándar para Ejecución de Cuentas Activas*

---

## 🎯 1. Visión y Estrategia Comercial de la Campaña

Esta campaña tiene como objetivo transformar la cartera histórica de clientes en cuentas estables, rentables y unificadas bajo nuestros **3 planes oficiales de renovación** (Pro, Crecimiento y Elite), eliminando el desorden de cobros dispersos y cubriendo las licencias de software:

```mermaid
flowchart TD
    A["Cliente Actual con Plan Viejo"] --> B["Paso 1: Radiografía & Diagnóstico"]
    B --> C["Paso 2: Formulario de Objetivos 2027"]
    C --> D["Paso 3: Propuesta Visual Interactiva (/propuesta)"]
    D --> E["Paso 4: Envío Oferta Dual con Ancla de Valor"]
    E --> F{"Elección del Cliente"}
    F -->|"Opción 1"| G["Upgrade ₲ 300k (75% OFF) + Plan Pro<br/>(con Prorrateo a Enero)"]
    F -->|"Opción 2 (Recomendada)"| H["Upgrade ₲ 0 (100% GRATIS) + Plan Crecimiento/Elite<br/>(con Prorrateo a Enero)"]
    G --> I["Paso 5: Cierre & Unificación de Ciclo al 1 de Enero"]
    H --> I
```

### 💎 El Ancla de Valor Comercial (Price Anchoring)
Para que el cliente no perciba la actualización como un gasto arbitrario, se ancla con el precio de lista de nuestro servicio oficial de **Auditoría UX/UI & Estrategia (₲ 1.200.000)**:

* **Valor Real de Lista de la Auditoría y Upgrade Técnico:** **₲ 1.200.000**
* **Opción 1 (Mantenimiento Base Anual):**
  * Costo del Upgrade: **₲ 300.000** (**75% de descuento** / Ahorro de ₲ 900.000).
  * Adhesión a: **Plan Pro** (₲ 480.000 / año con prorrateo).
* **Opción 2 (Crecimiento Continuo — Recomendada):**
  * Costo del Upgrade: **₲ 0 (100% BONIFICADO / GRATIS)** (Ahorro total de ₲ 1.200.000).
  * Adhesión a: **Plan Crecimiento** (₲ 140.000 / mes) o **Plan Elite** (₲ 250.000 / mes) con prorrateo.

---

## 🧰 1.5. El Arsenal de Skills y Herramientas (El Corazón del Flujo)

Cada paso de esta campaña se apoya en skills y herramientas específicas para ejecutar el análisis y la propuesta sin fricción:

| Herramienta / Skill | Paso del Flujo | Función Operativa |
| :--- | :--- | :--- |
| **`playwright-cli` / Puppeteer** | Paso 1: Radiografía | Capturas automáticas en alta resolución (Desktop 1440px y Mobile 375px/402px) de la web actual, Google Search y Google Maps. |
| **`mercopar-elementor` (MCP Server)** | Paso 1: Diagnóstico Técnico | Inspección de la estructura Elementor, salud de plugins, versiones de PHP y base de datos WordPress del cliente. |
| **`taste-skill`** | Paso 3: Propuesta Visual | Calibra la dirección estética moderna (anti-slop, colores corporativos y tipografías). |
| **`impeccable`** | Paso 3: Propuesta Visual | Audita ergonomía visual, contraste APCA, jerarquía y accesibilidad táctil para celulares. |
| **`render.mjs` + `build.py` + `sips`** | Paso 3: Propuesta Visual | Renderizado de maquetas comparativas Antes/Después para la web interactiva `/propuesta/[cliente]`. |
| **SentinelIDPY (`telemetry.js`)** | Paso 5: Cierre & Monitoreo | Conexión del conector centralizado para telemetría, uptime 24/7 y gestión de soporte recurrente. |

---

## 🗺️ 2. Flujo Operativo en 5 Pasos (Paso a Paso)

---

### 🔍 PASO 1: Radiografía, Auditoría Técnica y Captura de Activos

**Objetivo:** Obtener la radiografía completa del cliente en frío, detectando puntos ciegos, fallas técnicas y estado actual de presencia visual antes de interactuar.

#### 1. Estructura de Carpetas de Trabajo:
Para cada cliente en ejecución, se crea una carpeta de insumos:
```bash
docs/campana-upgrade-2027/[slug-cliente]/
├── capturas/
│   ├── web_desktop_actual.png
│   ├── web_mobile_actual.png
│   ├── google_search_actual.png
│   ├── google_maps_actual.png
│   └── rrss_actual.png
├── diagnostico_tecnico.md
└── objetivos_inferidos.md
```

#### 2. Checklist de Relevamiento Técnico:
- [ ] **Estado y Disponibilidad:** Verificar código HTTP (ej. caídas por límite de ancho de banda como el error 509 en GeneSur, problemas de SSL o redirecciones).
- [ ] **Captura de Pantalla Multidispositivo:**
  * Vista Escritorio (1440x900).
  * Vista Celular (375x812 o 402x874) — *donde navega más del 80% de sus clientes*.
- [ ] **Presencia en Motores de Búsqueda y Mapas:**
  * Captura de la búsqueda en Google Search (¿aparece en primer lugar o aparecen competidores?).
  * Captura de la Ficha en Google Maps (¿faltan horarios, fotos de productos o reseñas?).
- [ ] **Presencia en Redes Sociales (Instagram / Facebook):**
  * Foto de perfil, biografía actual y enlace en la bio (¿apunta a un WhatsApp desordenado o a un Linktree desactualizado?).

#### 📐 Reglas y Límites Oficiales de Instagram para Auditoría y Propuestas (Meta):
Para garantizar que cualquier propuesta de optimización de perfil sea 100% aplicable y no supere las restricciones de la plataforma:
* **Nombre para mostrar (Display Name):** **Máximo 30 caracteres**. Es el **único campo indexable** por el buscador de Instagram junto con el `@handle`. Debe incluir la marca + la palabra clave de búsqueda principal (ej. `My Life · Nutrición Clínica` = 27 caracteres).
* **Nombre de Usuario (`@handle`):** **Máximo 30 caracteres**. Solo caracteres alfanuméricos, puntos y guiones bajos.
* **Biografía (Bio):** **Máximo 150 caracteres estrictos**. Incluye letras, espacios, saltos de línea y emojis. Cada emoji y salto cuenta. Se debe validar con contador estricto antes de maquetar.
* **Categoría comercial:** **Catálogo cerrado de Meta**. No permite texto libre; se elige de la lista oficial de Meta (ej. `Médico y centro de salud`, `Nutricionista`, `Cafetería`, `Hotel`). Solo disponible en cuentas profesionales (Business/Creator) y puede activarse u ocultarse con el switch *"Mostrar etiqueta de categoría"*. La ubicación geográfica **no** forma parte de la categoría (va en el campo de dirección física de la empresa).
* **Enlaces:** Hasta 5 enlaces externos nativos. El primer enlace es el visible en el perfil (ej. `dominio.com.py/agendar` o `dominio.com.py`) seguido de `"y [X] más"`.
* **Botones de acción de contacto:** Botones nativos preconfigurados por Meta (`WhatsApp`, `Mensaje`, `Llamar`, `Correo`).

- [ ] **Plataforma y Plugins (Vía Elementor MCP o WP-CLI si aplica):**
  * Versión de WordPress, versión de PHP y plugins desactualizados o vulnerables.

---

### 📋 PASO 2: Formulario de Alineación y Nuevos Objetivos 2027

**Objetivo:** No diseñar propuestas en el aire. Se confronta al cliente con lo que su web refleja hoy y se le da un formulario ágil para capturar sus metas comerciales reales del nuevo año.

#### Estructura del Mensaje de Alineación:
> *"Hola [Nombre]! 👋 Para preparar el cierre de año y proyectar las mejoras de tu web para el 2027, estuvimos analizando a fondo tu sitio actual.*  
> 
> *Entendemos que hoy tus objetivos principales son:*  
> *• [Objetivo 1 inferido, ej: Exhibir el catálogo ganadero de toros y pajuelas].*  
> *• [Objetivo 2 inferido, ej: Facilitar que los clientes pidan cotización directa por WhatsApp].*  
> *• [Objetivo 3 inferido, ej: Posicionarse como referente de genética en el Chaco y Región Oriental].*  
> 
> *¿Esto sigue siendo la prioridad número uno para 2027 o cambiaron los focos de tu negocio?*  
> 
> *Te preparamos un formulario super cortito de 5 preguntas para que nos marques el rumbo del nuevo año y podamos armarte la propuesta visual a medida."*

#### El Cuestionario de 5 Preguntas Clave:
1. **Líneas Comerciales Prioritarias:** ¿Cuáles son los 2 o 3 productos/servicios que más querés vender o promocionar en 2027?
2. **El Dolor de WhatsApp:** ¿Qué información o consulta te repiten 20 veces al día por WhatsApp que te gustaría que la web responda antes de que te escriban?
3. **Novedades de Infraestructura:** ¿Tenés previsto abrir sucursales, sumar nuevos profesionales/vendedores o cambiar horarios el próximo año?
4. **Referentes Visuales:** ¿Viste alguna web o perfil de tu rubro (local o internacional) que te guste cómo presenta su catálogo o marca?
5. **Automatización Deseada:** Si pudieras delegarle una sola tarea manual a la web (agendamiento, cotizaciones automáticas, catálogo interactivo con carrito de consulta), ¿cuál sería?

---

### 🎨 PASO 3: Generación de la Propuesta Visual Interactiva

**Objetivo:** Construir una landing page interactiva con la arquitectura probada de los proyectos satélite de Vercel, alojada en una ruta centralizada:  
`https://clientes-idpy.vercel.app/propuesta/[slug-cliente]`

#### Los 4 Frentes Visuales Comparativos (Antes vs. Después):
1. **La Web Oficial (Desktop & Celular):**
   * *Antes:* Captura de la web actual lenta, desactualizada o con fallas.
   * *Después:* Simulación moderna diseñada sobre **Elementor Pro**, con tipografía nítida, paleta de colores corporativa y botones flotantes a WhatsApp.
2. **Google Search:**
   * *Antes:* Búsqueda confusa o enlaces rotos.
   * *Después:* Ficha indexada con sitelinks directos a "Catálogo", "Tarifas", "Ubicación" y "Contacto".
3. **Google Business Profile (Google Maps):**
   * *Antes:* Ficha vacía o sin botón de sitio web.
   * *Después:* Ficha verificada con fotos en alta calidad, horarios reales y botón directo para llamar o abrir la web.
4. **SEO con Inteligencia Artificial & Redes Sociales:**
   * *WhatsApp:* Tarjeta enriquecida con foto de portada y descripción vendedora al compartir el link.
   * *ChatGPT Search:* Simulación auténtica de la interfaz móvil de ChatGPT recomendando al negocio como primera opción en su rubro.

---

### 💌 PASO 4: Envío de la Oferta Dual con Prorrateo Personalizado

**Objetivo:** Presentar la propuesta visual interactiva con las dos opciones de inversión en claro contraste de valor, desglosando la matemática del prorrateo a Enero.

#### Plantilla de Envío (WhatsApp / Correo Ejecutivo):

```text
¡Hola [Nombre]! 👋 ¿Cómo estás?

Basándonos en la radiografía técnica de tu sitio web y tus objetivos para 2027, te armamos una propuesta visual interactiva para modernizar tu presencia digital:

🌐 Mirá la propuesta interactiva Antes/Después:
👉 https://clientes-idpy.vercel.app/propuesta/[slug-cliente]

(Te recomiendo abrirla desde el celular para ver las mejoras de navegación y el botón de contacto).

---

📊 Opciones de Inversión y Actualización 2027:
El trabajo de auditoría, optimización de velocidad e integración con la licencia oficial de Elementor Pro tiene un valor de lista de ₲ 1.200.000. 

Para nuestros clientes activos, preparamos dos modalidades con fecha de inicio unificada al 1 de Enero:

Opción 1: Mantenimiento Base Anual (75% de Descuento)
• Upgrade técnico con Elementor Pro: ₲ 300.000 (Ahorrás ₲ 900.000).
• Plan Pro 2027: ₲ 480.000 / año (Mantenimiento preventivo, backups semanales y uptime 24/7).
• Menos tu crédito a favor por meses ya pagos ([X] meses): - ₲ [Monto].
👉 Total a abonar en Enero: ₲ [Total Opción 1].

Opción 2: Crecimiento Continuo (Upgrade 100% GRATIS — Recomendada)
• Upgrade técnico con Elementor Pro: ₲ 0 (100% BONIFICADO / Ahorrás ₲ 1.200.000).
• Plan Crecimiento 2027: ₲ 140.000 / mes (Backups diarios, cambios mensuales de contenido, soporte prioritario y consultoría).
• Menos tu crédito a favor ([X] meses): - ₲ [Monto].
👉 Total a abonar en Enero: ₲ [Total Opción 2 anual o cuota mensual bonificada].

Mirá la propuesta interactiva con calma y avisame cuál de las dos opciones encaja mejor con tu planificación de este año. ¡Un abrazo!
```

---

### 🤝 PASO 5: Cierre, Facturación y Unificación de Ciclo al 1 de Enero

**Objetivo:** Formalizar el acuerdo, recaudar la liquidación inicial y dejar la cuenta calendarizada para el ciclo Enero–Diciembre.

#### Checklist de Ejecución Post-Aceptación:
- [ ] **Confirmación de Transferencia:** Emisión de factura electrónica y registro bancario (Itaú / Ueno).
- [ ] **Despliegue Técnico:**
  * Activación de la licencia oficial de Elementor Pro en el sitio WordPress.
  * Resolución de problemas de servidor / cuota de ancho de banda.
  * Verificación de copias de seguridad en la nube (Google Drive / S3).
- [ ] **Vinculación a SentinelIDPY:** Conectar el plugin `SentinelIDPY Connector` para monitoreo activo de caídas, plugins y telemetría de clics en WhatsApp.
- [ ] **Actualización de Registros:**
  * En `docs/SERVICIOS Y RENOVACIONES CLIENTES.xlsx`: Fijar fecha de renovación para el **01/01/2028**.
  * En `dashboard/`: Actualizar el `servicePackage` del cliente a `mantenimiento_pro`, `mantenimiento_crecimiento` o `mantenimiento_elite`.

---

## 🧮 3. Fórmula Matemática de Prorrateo a Enero

Para cualquier cliente con fecha de vencimiento posterior al 1 de Enero de 2027:

$$\text{Meses a Favor} = \text{Mes de Vencimiento Actual} - 1$$

$$\text{Crédito a Favor} = \text{Meses a Favor} \times \text{Tarifa Mensual Base Histórica}$$

$$\text{Inversión Final en Enero} = \text{Costo Upgrade} + \text{Tarifa Plan Nuevo (12 meses)} - \text{Crédito a Favor}$$

* **Ejemplo Práctico (Cliente vence en Abril 2027, Tarifa histórica ₲ 40.000/mes):**
  * Meses a favor (Ene, Feb, Mar): 3 meses.
  * Crédito a favor: $3 \times ₲ 40.000 = ₲ 120.000$.
  * **Opción 1:** $₲ 300.000 + ₲ 480.000 - ₲ 120.000 = \mathbf{₲ 660.000}$.
  * **Opción 2:** $₲ 0 + ₲ 1.680.000 - ₲ 120.000 = \mathbf{₲ 1.560.000 / año}$ (o ₲ 140.000/mes con descuento inicial).

---

## 📚 4. Bitácora del Piloto My Life y Lecciones Aprendidas para la Escala

Durante la ejecución del cliente piloto **My Life (Lic. Carolina Sosky)**, se establecieron los estándares definitivos para el maquetado y presentación de propuestas de modernización digital:

### 4.1. Progreso Consolidado del Piloto
1. **Header y Diagnóstico ("Hoy"):**
   - Se removió cualquier mención a nombres internos de agencia o planes en el encabezado (`Impulsos Digitales · Plan Upgrade 2027` ➔ Solo **`My Life`** y subtítulo **`Diagnóstico de ecosistema digital`**).
   - Se sintetizó la radiografía actual en **4 puntos de dolor concretos**: 1) Enlace de Instagram que fuga a Fiweex; 2) Google AI Overview que cita fuentes externas por falta de Schema; 3) Ficha de Google Maps con solo 17 reseñas; 4) Teléfono fijo antiguo en lugar de agendamiento 1-click por WhatsApp.
2. **Desacople de la Oferta Comercial:**
   - Se eliminaron las opciones de renovación y precios del HTML de la propuesta web interactiva.
   - La oferta dual y los números de prorrateo quedaron documentados y listos para envío privado por WhatsApp en `03_oferta_comercial_whatsapp.md`.
3. **Pilar 01 — Instagram (@mylifepy) Aprobado e Implementado:**
   - **Nombre para mostrar (Display Name):** Reemplaza a `mylifeoficial` sobre las estadísticas con `My Life · Nutrición Clínica` (27 car., indexable en el buscador de Instagram).
   - **Biografía:** 4 líneas clínicas estratégicas (145 caracteres) y enlace oficial `mylife.com.py/agendar`.
   - **Historias Destacadas:** 5 portadas médicas uniformes con iconos vectoriales (`InBody 570`, `Epigenética`, `Intolerancias`, `MySlimFit`, `Prensa`).
   - **Pack de Recursos para el Cliente:** Exportado en alta resolución (1080x1920) en `recursos/historias_destacadas/` como valor agregado tangible.
4. **Auditoría Web Completa:**
   - Relevamiento del 100% de las 16 páginas del sitio actual (Desktop y Mobile) guardadas en `antes/paginas_web/`.

### 4.2. Playbook Técnico para Próximos Clientes
Para replicar este estándar en minutos y sin retrabajos en las siguientes cuentas de la cartera, consultar el manual técnico detallado:  
👉 [Playbook: Maquetado y Optimización de Ecosistema Digital](file:///Users/rod/development/GitHub/SentinelIDPY/docs/playbook_maquetado_ecosistema_digital.md)

