# SOP: Auditoría UX/UI, Alineación Estratégica y Creación de Propuestas de Upgrade Web

**Impulsos Digitales / SentinelIDPY**  
*Documento de Procedimiento Operativo Estándar Reutilizable para Clientes Actuales y Cuentas en Mantenimiento*

---

## 🎯 Objetivo del Procedimiento

Sistematizar el proceso de **revisión, auditoría UX/UI, inferencia de objetivos, validación ágil y maquetación de propuestas de modernización web** para clientes con sitios desactualizados, migrándolos de planes de solo hosting o mantenimiento básico a **planes de mantenimiento activo (Plan Pro, Crecimiento o Elite)**.

El entregable final es una **propuesta visual interactiva desplegada en Vercel** donde el cliente puede ver la comparativa real Antes vs. Después de su sitio web y su presencia digital.

---

## 🧭 Flujo Operativo en 6 Pasos

```mermaid
flowchart TD
    P1["1. Captura Completa de la Web & RRSS<br/>(Desktop 1440px + Mobile 402px)"] --> P2["2. Inferencia de Objetivos Comerciales<br/>(Basado en actividad en redes y contenidos)"]
    P2 --> P3["3. Validación de Alineación Web<br/>(Detectar brechas y fricciones de conversión)"]
    P3 --> P4["4. Formulario Ágil de 5 Preguntas<br/>(Validación por WhatsApp con el cliente)"]
    P4 --> P5["5. Diagnóstico de Fixes UX/UI<br/>(Web primero: Home + páginas clave; luego perfiles RRSS)"]
    P5 --> P6["6. Maquetación de Propuesta & Despliegue en Vercel<br/>(Template MiPyME Express extendido + Oferta de Plan)"]
```

---

### PASO 1: Relevamiento y Captura Completa de Activos (Desktop & Mobile)

1. **Relevamiento de URL y Páginas**:
   * Mapear la totalidad de páginas del sitio web del cliente (Home, Quiénes Somos, Servicios individuales, Contacto, Agendamiento, Blog).
2. **Captura en Dos Formatos Estándar**:
   * **Desktop (1440px ancho)**: Captura de pantalla completa (*full page*) en alta resolución.
   * **Mobile (375px - 402px ancho)**: Captura completa simulando navegación en smartphone.
   * *Herramienta recomendada*: Scripts con Playwright (`playwright-cli`) o extensiones de captura de página completa en Chrome.
   * *Nomenclatura*: Guardar en `antes/paginas_web/` como `01_inicio_desktop.png`, `01_inicio_mobile.png`, `02_servicio_desktop.png`, etc.
3. **Captura de Perfiles de Presencia Digital (Solo Perfil, NO contenido)**:
   * **Instagram**: Perfil móvil mostrando nombre, bio, link actual y portadas de historias destacadas.
   * **Google Search**: Resultados de búsqueda en móvil para el nombre de marca (revisando si activa AI Overview o sitelinks rotos).
   * **Google Maps**: Ficha local de Google Business (calificación, reseñas, botón de sitio web).
   * **WhatsApp Preview**: Tarjeta Open Graph que se genera al compartir el enlace de la web en WhatsApp.

---

### PASO 2: Inferencia de Objetivos Comerciales

Antes de contactar al cliente, el equipo analiza su actividad pública para inferir sus metas reales:
1. **Actividad en Redes Sociales (Instagram / TikTok / Facebook)**:
   * ¿Qué servicios promocionan con mayor frecuencia?
   * ¿Qué productos o novedades anuncian en stories o posts recientes?
   * ¿A dónde dirigen el tráfico de su biografía?
2. **Perfil del Decisor y Propuesta de Valor**:
   * ¿Es una clínica, estudio profesional, empresa B2B o comercio?
   * ¿Su valor diferencial es la tecnología, la trayectoria del fundador, el precio o la exclusividad?
3. **Formulación de Hipótesis**:
   * Redactar 3 objetivos estratégicos que la empresa parece perseguir en el ciclo entrante.

---

### PASO 3: Validación de Alineación de la Web Actual

Contrastar los objetivos inferidos contra el estado técnico y funcional del sitio:
* **Fricción de Contacto**: ¿Hay botón directo a WhatsApp o siguen usando teléfono de línea baja y formularios viejos?
* **Pérdida de Tráfico / Fuga**: ¿Usan enlaces externos en bio (Linktree, Fiweex) porque su web no tiene vista móvil ágil?
* **Estructura y Jerarquía**: ¿La web carece de encabezados `<h1>`, meta descripciones o fotos de calidad?
* **Legibilidad para IA**: ¿ChatGPT, Google Gemini y Google AI pueden extraer datos estructurados (`MedicalBusiness`, `LocalBusiness`, `FAQPage`) o la web es invisible para la IA?

---

### PASO 4: Formulario de 5 Preguntas Rápidas (WhatsApp)

Para calibrar los objetivos sin reuniones largas ni burocracia, se envía un mensaje breve de apertura con 5 preguntas estratégicas:
1. **Servicios Prioritarios**: *¿Cuáles son los 2 o 3 servicios prioritarios donde quieren concentrar clientes este año?*
2. **Mecánica de Contacto**: *¿Prefieren WhatsApp directo inteligente o agendamiento de turnos online?*
3. **Visibilidad en IA y Búsqueda**: *¿Es prioridad que ChatGPT y Google Maps los recomienden como primera opción local?*
4. **Nuevos Lanzamientos**: *¿Tienen previsto lanzar nuevos programas, cursos, productos o servicios?*
5. **Material Visual**: *¿Cuentan con fotos o videos institucionales recientes para renovar el look visual?*

---

### PASO 5: Diagnóstico de Fixes UX/UI (Web Primero + Perfiles RRSS)

> [!IMPORTANT]
> **Principio de Eficiencia**: No es necesario rediseñar todas las páginas desde cero. El valor radica en identificar **oportunidades de alto impacto** y describir los **fixes textuales** con precisión quirúrgica.

#### A. Fixes del Sitio Web (Foco Principal):
1. **Home / Página de Inicio**:
   * Hero section con propuesta de valor clara y H1 semántico.
   * Selector rápido de servicios prioritarios.
   * Módulo nativo "Link-in-Bio" para retener tráfico móvil de redes sociales.
   * Botón flotante inteligente de WhatsApp con mensaje preconfigurado.
2. **Páginas de Servicios Clave**:
   * Estructura visual de beneficios y proceso en 3 pasos (en lugar de bloques densos de texto).
   * Tablas comparativas o preguntas frecuentes (FAQ) colapsables.
   * Llamada a la acción (CTA) directa al final de cada página.
3. **Página de Contacto / Agendamiento**:
   * Sustitución de formularios estáticos y teléfonos fijos por canales directos y mapa interactivo.

#### B. Fixes de Perfiles Digitales (Solo Optimización de Perfil):
* **Instagram**: Optimizar nombre para búsqueda (`Nombre · Rubro/Especialidad`), biografía con jerarquía y llamados claros, enlace oficial en el dominio del cliente, portadas de destacadas uniformes.
* **Google Maps**: Estrategia de reseñas y enlace verificado al sitio web.
* **Google Search & Motores de IA**: Implementación de Schema Markup (`LocalBusiness`, `MedicalBusiness`, `FAQPage`) para ser citados por ChatGPT, Claude y Gemini.

---

### PASO 6: Maquetación de la Propuesta & Despliegue en Vercel

Se utiliza como base la arquitectura del template **Mi Primera Web MiPyMEs**, extendiendo la sección **Web** como el elemento central:

#### Estructura Jerárquica del HTML de Propuesta:
1. **Header & Diagnóstico Ejecutivo**: Resumen de hallazgos y puntos ciegos detectados.
2. **BLOQUE 1: Sitio Web Oficial (Foco Principal)**:
   * **Home Actual vs. Propuesta**: Comparativa visual en Desktop y Mobile.
   * **Páginas Clave & Fixes**: Muestrario de páginas actuales con sus oportunidades de mejora descritas en texto.
3. **BLOQUE 2: Instagram & Retención de Tráfico**: Comparativa del perfil optimizado (bio, nombre, historias destacadas, link propio).
4. **BLOQUE 3: Google Search & Snippet Móvil**: Comparativa del resultado de búsqueda optimizado con sitelinks.
5. **BLOQUE 4: Google Maps & Reputación Local**: Comparativa de la ficha optimizada con botón de sitio web.
6. **BLOQUE 5: Asistentes de IA & WhatsApp Preview**: Cómo recomienda ChatGPT y cómo se ve el enlace al compartirlo.
7. **Oferta Comercial de Upgrade**: Presentación dual (Opción 1: Upgrade técnico reducido + Plan Pro anual; u Opción 2: Upgrade 100% bonificado + Plan Crecimiento o Elite mensual).

#### Despliegue en Vercel:
* El repositorio contenedor (ej. `clientes-idpy`) opera como un proyecto estático con `cleanUrls: true` en `vercel.json`.
* Cada cliente reside en su carpeta: `/propuesta/[slug]/index.html`.
* Se publica en Vercel con un comando directo o push a `main`, entregando un enlace limpio y profesional para el cliente.
