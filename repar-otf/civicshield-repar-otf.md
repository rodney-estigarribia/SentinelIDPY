# CivicShield Py — Dossier Maestro Consolidado (Alianza REPAR+ & Impulsos Digitales para OTF)

**Socios**: **REPAR+** (Organización postulante — Dirección Ejecutiva: Hugo González) + **Impulsos Digitales** (Aliado técnico — Coordinación General y Technical Lead: Rodney Estigarribia)  
**Fondo Objetivo**: Open Technology Fund (OTF) — *Internet Freedom Fund (IFF)*  
**Estado**: Propuesta Activa v2.1 (100% Autosuficiente en OTF — 8 meses de ejecución)  
**Documento Maestro Consolidado**: 2026-12-08 *(centraliza todo el material estratégico, técnico, de relevamiento y archivo histórico de la alianza REPAR+ / OTF)*

---

## Índice General

### Parte I — Propuesta Activa: CivicShield Py (v2.1 Consolidada para OTF)
1. [Ficha de Alianza, Resumen Ejecutivo y Definición del MVP (3 Núcleos)](#1-ficha-de-alianza-resumen-ejecutivo-y-definición-del-mvp-3-núcleos)
2. [Modelo de Amenazas (Threat Model Paraguay), Evidencia y Fuentes](#2-modelo-de-amenazas-threat-model-paraguay-evidencia-y-fuentes)
3. [Arquitectura Técnica, Flujo de Datos, Aislamiento, Sanitizador y Elegibilidad Web](#3-arquitectura-técnica-flujo-de-datos-aislamiento-sanitizador-y-elegibilidad-web)
4. [Matriz de Trazabilidad, Métricas Auditables, Entregables FOSS y Cadena de Suministro](#4-matriz-de-trazabilidad-métricas-auditables-entregables-foss-y-cadena-de-suministro)
5. [Plan Técnico (8 Meses), QA/Pentest, Equipo y Presupuesto Consolidado](#5-plan-técnico-8-meses-qapentest-equipo-y-presupuesto-consolidado)
6. [Estrategia de Levantamiento de Evidencia y Matriz de Cohorte Piloto](#6-estrategia-de-levantamiento-de-evidencia-y-matriz-de-cohorte-piloto)
7. [Pendientes Abiertos para Cierre con Hugo González / REPAR+](#7-pendientes-abiertos-para-cierre-con-hugo-gonzález--repar)

### Parte II — Contexto Estratégico, Criterios Oficiales OTF y Lecciones Aprendidas
8. [Criterios Oficiales del OTF Application Guidebook y Gate Pre-Entrega](#8-criterios-oficiales-del-otf-application-guidebook-y-gate-pre-entrega)
9. [Análisis Forense de Propuestas Rechazadas (#23702 y #24020) y Checklist Anti-Rechazo](#9-análisis-forense-de-propuestas-rechazadas-23702-y-24020-y-checklist-anti-rechazo)
10. [Benchmark de Proyectos Aprobados por OTF (Deflect, Tella, OONI, CENO)](#10-benchmark-de-proyectos-aprobados-por-otf-deflect-tella-ooni-ceno)
11. [Historial de Devoluciones Oficiales de Hugo González](#11-historial-de-devoluciones-oficiales-de-hugo-gonzález)
12. [Respuestas Técnicas al Cuestionario de 39 Preguntas de Hugo](#12-respuestas-técnicas-al-cuestionario-de-39-preguntas-de-hugo)

### Parte III — Financiamiento Paralelo, Secuenciamiento y Archivo Técnico de Referencia
13. [Catálogo de Donantes Paralelos e Iniciativa Separada (Ley 7363 / Componente B)](#13-catálogo-de-donantes-paralelos-e-iniciativa-separada-ley-7363--componente-b)
14. [Dinámica de Secuenciamiento OTF y Parámetros Originales de REPAR+](#14-dinámica-de-secuenciamiento-otf-y-parámetros-originales-de-repar)
15. [Archivo Técnico de Referencia: Módulos CivicVault Py y Opciones en Reserva](#15-archivo-técnico-de-referencia-módulos-civicvault-py-y-opciones-en-reserva)

---

# PARTE I — PROPUESTA ACTIVA: CIVICSHIELD PY (v2.1 CONSOLIDADA PARA OTF)

## 1. Ficha de Alianza, Resumen Ejecutivo y Definición del MVP (3 Núcleos)

### 1.1 Ficha de Alianza y Decisión Estratégica Vigente
* **Organización postulante**: **REPAR+**, asociación sin fines de lucro dedicada a `[completar misión institucional]` (Dirección Ejecutiva: **Hugo González**).
* **Aliado técnico**: **Impulsos Digitales** (Coordinación General y Technical Lead: **Rodney Estigarribia**).
* **Fondo y duración**: Open Technology Fund (OTF) — *Internet Freedom Fund (IFF)* | **8 meses de ejecución**.
* **Enfoque de financiamiento (Autosuficiencia 100% OTF)**: En acuerdo con las últimas orientaciones de REPAR+ (noviembre 2026), **CivicShield Py se diseña como una intervención 100% autosuficiente financiable únicamente con el contrato de OTF**, sin depender de la aprobación paralela de un segundo donante.
* **Qué queda fuera del alcance OTF**: Análisis jurídico, incidencia (*policy advocacy*), adecuación institucional/contable ordinaria a la Ley 7363 y *overhead* administrativo genérico. Si REPAR+ decide impulsar esa línea, se gestiona como un proyecto completamente separado e independiente (ver [Sección 13](#13-catálogo-de-donantes-paralelos-e-iniciativa-separada-ley-7363--componente-b)).

### 1.2 Resumen Ejecutivo y Cadena Causal de Internet Freedom
Este documento consolida la propuesta de REPAR+ (con Impulsos Digitales como aliado técnico) para postular **CivicShield Py** al *Internet Freedom Fund (IFF)* de OTF. Incluye componentes modulares de software libre y de código abierto (FOSS) diseñados para cubrir las amenazas documentadas en la Sección 2.

> **Cadena Causal de Internet Freedom**  
> Organizaciones cívicas y medios independientes en Paraguay sufren incidentes de suplantación, hackeos y ataques web porque operan sobre infraestructura obsoleta y desprotegida → Carecen de recursos y herramientas adaptadas para blindar sus sistemas y proteger a sus beneficiarios → **CivicShield Py** responde con una suite FOSS automatizada de hardening, sanitización local y resiliencia de red → Validada mediante despliegues en producción real en una cohorte piloto (6–8 organizaciones) y una auditoría externa independiente → Garantizando la continuidad operativa, la privacidad de datos y la libertad de expresión de la sociedad civil bajo riesgo.

### 1.3 Qué es CivicShield Py (Definición del Producto y MVP en 3 Núcleos)
**CivicShield Py** es una suite modular de software libre (FOSS) compuesta por:
1. **`civicshield-sanitizer`**: aplicación/CLI local sin conexión (Python + UI web local offline) para limpiar metadatos y detectar datos sensibles en documentos antes de publicarlos.
2. **`civicshield-cli`**: asistente guiado de configuración y verificación para proteger correos, dominios y sitios web, y ejecutar/verificar respaldos.
3. **`civicshield-playbooks`**: paquetes automatizados y reproducibles de despliegue y respaldo (Ansible + Docker Compose + plantilla web estática accesible).

Al finalizar el proyecto, cualquier organización o equipo técnico en América Latina podrá descargar, instalar y reutilizar la herramienta. Las 6–8 organizaciones piloto operan como **cohorte de validación en campo**, no como una consultoría aislada.

El **MVP se organiza estrictamente en 3 núcleos**:

1. **Núcleo 1 — Sanitización local de documentos**: Limpieza local sin conexión de metadatos ocultos (autor, ubicación, historial de cambios) y detección guiada de datos personales visibles antes de publicar archivos.
2. **Núcleo 2 — Protección de identidades, correo, dominio y web**: Configuración y verificación de seguridad en correos y dominios (SPF, DKIM, DMARC, DNSSEC), gestor de contraseñas FOSS (Vaultwarden) con doble factor de autenticación (2FA FIDO2/TOTP), y migración hacia sitios web estáticos más seguros en organizaciones que califiquen (o refuerzo y respaldos en sitios que permanezcan en WordPress).
3. **Núcleo 3 — Continuidad y recuperación**: Copias de seguridad cifradas y automatizadas (Restic AES-256) hacia destinos externos independientes, monitoreo básico de disponibilidad y recuperación guiada ante caídas (RTO ≤ 45 min).

* **Módulos opcionales condicionales**: Publicación en Tor (`.onion v3`), OnionBalance, copias públicas en IPFS y nodos físicos dedicados con cifrado de disco (`LUKS`) se activan **únicamente** si el modelo de amenazas y el diagnóstico inicial de una organización específica lo justifican.
* **Valor diferencial frente a instalar herramientas por separado**: Una organización sin personal DevOps no logra el mismo resultado instalando 6 aplicaciones sueltas (enlazar DMARC `p=reject`, Restic con rotación de llaves, compilación estática sin romper redirecciones y limpieza de metadatos de decenas de PDFs). El valor diferencial de CivicShield Py está en unirlas bajo **perfiles de seguridad opinados listos para usar, instalación reproducible paso a paso, validaciones previas a la publicación y recuperación guiada**.

---

## 2. Modelo de Amenazas (Threat Model Paraguay), Evidencia y Fuentes

Para cumplir con el rigor exigido por el *Internet Freedom Fund* de OTF, este modelo distingue estrictamente tres niveles de certeza: **hechos comprobados** (documentados por fuentes públicas verificables), **riesgos observados** (plausibles por inferencia técnica y a medir en línea base del piloto) y **escenarios de contingencia**. No se atribuyen ataques al Estado sin evidencia verificable.

### 2.1 Adversarios y Capacidades Observadas

| Adversario | Nivel de Capacidad Técnica | Motivación / Vector Principal |
| :--- | :--- | :--- |
| **1. Actores Estatales / Fuerzas de Seguridad** | Media-Alta (acceso legal/operativo a telcos y capacidades de compra) | Monitoreo OSINT en redes sociales (documentado en protestas), requerimientos a operadoras de telecomunicaciones y despliegue de reconocimiento facial urbano sin auditorías de privacidad `[4]`, `[5]`. Vector: rastreo de redes y perfilamiento de personas. |
| **2. Grupos Coordinados y Actores Partidarios** | Media (DDoS de bajo costo, ingeniería social, doxxing) | Campañas de acoso digital y denuncias masivas coordinadas para dar de baja cuentas, filtración de datos privados (*doxxing*) y ataques DDoS contra portales críticos durante protestas o elecciones `[2]`, `[3]`. |
| **3. Ciberatacantes Oportunistas** | Media (escaneo automatizado de exploits conocidos) | Escaneo masivo de vulnerabilidades en CMS desactualizados (WordPress/Joomla) y paneles cPanel sin 2FA. Vector: inyección maliciosa, *defacement*, extorsión o secuestro de hosting. |
| **4. Puntos de Falla de Infraestructura / Telcos** | Alta sobre el canal local (control DNS `.py` y rutas) | Suspensión administrativa temporal de dominios ante disputas registrales (NIC-PY) o cortes de servicio. |

### 2.2 Taxonomía de Activos a Proteger
1. **Datos de personas en situación de riesgo**: Listas de beneficiarios, testimonios de abusos de DDHH, datos de defensores del territorio e identidades de personas LGBTIQ+.
2. **Identidad institucional y canales de comunicación**: Cuentas de correo electrónico institucional, credenciales de administración de dominio (DNS) y redes sociales.
3. **Disponibilidad de la información pública**: Sitios web de denuncias, investigaciones periodísticas y repositorios documentales.
4. **Infraestructura y dispositivos de trabajo**: Servidores web, repositorios de copias de seguridad y equipos de trabajo locales.

### 2.3 Matriz de Amenazas, Controles, Riesgos Residuales y Validación

| Amenaza | Activo Protegido | Clasificación | Evidencia Documentada en Paraguay | Control en CivicShield | Riesgo Residual | Prueba de Validación |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Toma de cuentas y Phishing** | Cuentas de correo, redes sociales, Git y paneles | **HECHO COMPROBADO** | 94.6% de organizaciones sin protocolos formales ni registros de incidentes y >38% de defensores encuestados que reportaron hackeos e ingresos no autorizados (Estudio TEDIC/CODEHUPY/Karisma sobre 130 defensores) `[1]`. | **Núcleo 2**: Doble factor de autenticación (2FA FIDO2/TOTP) obligatorio, gestor Vaultwarden y revisión de sesiones. | Engaños en tiempo real (phishing avanzado / robo de sesión) o malware en la computadora del usuario. | % cuentas críticas con 2FA habilitado y verificación de ausencia de claves compartidas en texto plano. |
| **Suplantación de Correo (Spoofing)** | Dominio institucional y reputación de correo | **RIESGO OBSERVADO** | Advertencias documentadas de ingeniería social, suplantación y phishing contra sociedad civil `[1]`; la ausencia de DMARC en modo `reject` se medirá como línea base en el relevamiento técnico del piloto. | **Núcleo 2**: Configuración automatizada de autenticación de correo y dominio (SPF, DKIM, DMARC `p=quarantine`/`reject` y DNSSEC). | Correos enviados desde dominios visualmente parecidos (*lookalike domains*) fuera del control de la organización. | Verificación técnica automatizada de registros DNS (`checkdmarc`) y revisión de reportes de correo. |
| **Vulneración de CMS (WordPress)** | Sitio web público y servidor | **RIESGO OBSERVADO** | Ataques automatizados frecuentes a CMS con plugins desactualizados y ola documentada de *defacement* a portales en Paraguay (junio 2025) `[2]`; la exposición concreta de cada organización se auditará en el piloto. | **Núcleo 2**: Migración a sitio web estático (según elegibilidad) o refuerzo de seguridad y respaldos en el sitio actual. | Compromiso de la cuenta de código (Git/CDN) o fallos en librerías de terceros en el pipeline de compilación. | Escaneo externo de vulnerabilidades verificando ausencia de servicios dinámicos expuestos. |
| **Exposición de Metadatos (Doxxing)** | Documentos públicos y datos de beneficiarios | **HECHO COMPROBADO** | Publicación de PDFs institucionales sin sanitización previa (autores, rutas internas y coordenadas EXIF intactas) y ausencia de protocolos en el 94.6% de las organizaciones `[1]`. | **Núcleo 1**: Limpieza local de metadatos y minimización/pseudonimización de datos personales antes de publicar. | Reidentificación indirecta en muestras pequeñas u omisión humana al publicar sin limpiar el archivo. | ≥ 98% de archivos de prueba procesados sin metadatos residuales en inspección automática (`exiftool`). |
| **Pérdida de Datos / Ransomware** | Archivos internos, bases y configuración DNS/web | **RIESGO OBSERVADO** | Ausencia generalizada de protocolos formales y copias de seguridad automatizadas y cifradas fuera de sitio `[1]`. | **Núcleo 3**: Copias de seguridad cifradas automatizadas fuera de sitio (Restic AES-256) y respaldo de configuración de dominio. | Pérdida de cambios realizados después de la última copia de seguridad programada (RPO). | Simulacro cronometrado de restauración completa con tiempo de recuperación (RTO) ≤ 45 min. |
| **Ataques DDoS / Bloqueo de Proveedor** | Disponibilidad del sitio web y dominio (`.py`) | **RIESGO OBSERVADO / CONTINGENCIA** | Entorno cívico clasificado como "Obstructed" (52/100) con hostigamiento a prensa y protestas `[3]` e incidentes de *defacement*/caídas en portales nacionales `[2]`. Sin bloqueo IP nacional sistemático hoy; posibles disputas administrativas en NIC-PY. | **Núcleo 2+3**: CDN global + sitio portable (migración ~30 min). Tor (`.onion`)/IPFS y hardware físico opcionales según diagnóstico. | Bloqueo simultáneo de varios proveedores en la web abierta (mitigable activando Tor/IPFS). | Pruebas de carga controladas y simulacro cronometrado de cambio de proveedor de alojamiento. |

### 2.4 Fuentes y Referencias Verificables
* **`[1]` TEDIC, CODEHUPY & Fundación Karisma (2024)**: *«Ciberseguridad en defensoras y defensores de derechos humanos en Paraguay»* (130 encuestas; 94.6% sin protocolos ni registros; >38% reportó hackeos e ingresos no autorizados). Sitio: https://www.tedic.org/ciber_def/ | PDF: https://www.tedic.org/wp-content/uploads/2024/10/Ciberseguridad-en-DDHH-en-Py-WEB.pdf
* **`[2]` ABC Color (Junio 2025)**: *«Otro ciberataque golpea a instituciones públicas»* — ola de ataques coordinados y *defacement* contra portales web en Paraguay (contenidos por MITIC / CERT-PY). Enlace: https://www.abc.com.py/politica/2025/06/24/otro-ciberataque-golpea-a-instituciones-publicas/
* **`[3]` CIVICUS Monitor (Paraguay Country Profile)**: Calificación del espacio cívico como "Obstructed" (52/100), documentando leyes restrictivas sobre ONGs, hostigamiento a defensores/periodistas y restricciones a protestas. Enlace: https://monitor.civicus.org/country/paraguay/
* **`[4]` Última Hora (Septiembre 2025)**: *«Así espió la Policía a jóvenes que organizaron la manifestación de la Generación Z»* — informes policiales elevados al Ministerio Público documentando monitoreo OSINT e infiltración en grupos de WhatsApp y Telegram durante protestas. Enlace: https://www.ultimahora.com/asi-espio-la-policia-a-jovenes-que-organizaron-la-manifestacion-de-la-generacion-z
* **`[5]` TEDIC (Campaña *«Con mi cara no»*)**: Documentación sobre el despliegue de cámaras con reconocimiento facial por el Ministerio del Interior (Sistema 911 / Asunción) sin marco regulatorio específico ni auditorías públicas de privacidad de datos. Enlace: https://www.tedic.org/con-mi-cara-no-mas-vigilancia-significa-mas-seguridad/

*(Referencia adicional de campo: línea de ayuda de TEDIC 2024–2025 con 18 casos documentados y acompañados de violencia digital y vulneraciones a activistas/periodistas).*

---

## 3. Arquitectura Técnica, Flujo de Datos, Aislamiento, Sanitizador y Elegibilidad Web

### 3.1 Diagrama de Flujo de Datos y Límites de Confianza

```mermaid
flowchart LR
    subgraph L1["ZONA LOCAL DE LA ONG (Límite de Confianza 1 - 100% Offline)"]
        A["Archivos Sensibles\n(PDF, DOCX, XLSX, JPG, PNG)"] -->|procesamiento local| B["Sanitizador Local Offline\n- EXIF/XMP/autores\n- Detección PII + agregación/HMAC"]
        V["Vaultwarden + 2FA\n(FIDO2 / TOTP)"]
        R["Agente Restic\n(Cifrado AES-256 local)"]
    end

    subgraph L2["PUBLICACIÓN PORTABLE Y DNS (Límite de Confianza 2)"]
        C["Generador Estático + Editor\n(o WordPress endurecido)"] -->|solo estáticos compilados| D["CDN / Pages\nPortable a VPS (~30 min)"]
        DNS["Zona DNS Endurecida\nDNSSEC, SPF, DKIM, DMARC"] -.->|respaldo zona| D
    end

    subgraph L3["CONTINUIDAD Y RECUPERACIÓN (Límite de Confianza 3)"]
        E["Destino Externo Cifrado\n(Nube independiente o Nodo local)\nRestauración guiada <= 45 min"]
    end

    subgraph L4["CAPA 4 CONDICIONAL (Según Threat Model)"]
        F["Tor (.onion v3) / OnionBalance\nIPFS / Hardware cifrado (LUKS)"]
    end

    B -->|solo documentos limpios| C
    V -.->|accesos 2FA| DNS
    C -->|contenido y config| R
    R -->|datos cifrados AES-256| E
    D -.->|si aplica riesgo| F
```

### 3.2 Capas, Aislamiento y Rutas de Salida
* **Límite de Confianza 1 (Local / Offline)**: Todo archivo sensible (`PDF, DOCX, XLSX, JPG, PNG`) se procesa exclusivamente en la computadora local de la organización. Ningún dato en bruto viaja a servidores externos. Hacia la web pública solo salen archivos estáticos compilados y documentos previamente sanitizados.
* **Aislamiento estricto entre organizaciones**: **Sin infraestructura compartida entre ONGs**. Cada organización mantiene su propio repositorio Git, credenciales DNS/hosting separadas, llaves Restic independientes y contenedores aislados. Un incidente en una organización no compromete al resto.
* **Capa 1 — Identidad, Correo y DNS**: DNSSEC (donde el registrador lo soporte), SPF (`-all`), DKIM, DMARC (`p=quarantine`/`p=reject`), gestor de contraseñas FOSS (Vaultwarden) y 2FA obligatorio (FIDO2/TOTP).
* **Capa 2 — Sanitización y Minimización Local**: Especificada en detalle en la Sección 3.3.
* **Capa 3 — Sitio Web Estático Portable y Ruta de Salida**: Basado en un generador de sitios estáticos open source (Astro/Hugo) acoplado a un editor visual web sencillo, alojado sin costo (USD 0/mes) en Cloudflare Pages o GitHub Pages. Para evitar dependencia de un único proveedor externo, el paquete compilado es 100% portable: si un proveedor suspende la cuenta, la ONG puede redesplegar en cualquier VPS en ~30 minutos respaldando su zona DNS.
* **Capa 4 — Módulos Condicionales**: Tor Hidden Service (`.onion v3`), OnionBalance, publicación P2P en IPFS (solo contenido 100% público y sanitizado) y hardware físico cifrado (`LUKS`) se activan únicamente cuando el diagnóstico inicial demuestre necesidad real. **No se asumen 8 Mini-PCs por defecto**: el relevamiento define qué ONG usa infraestructura actual, cuál VPS y cuál justifica nodo físico.

### 3.3 Especificación Precisa del Sanitizador Local (`civicshield-sanitizer`)
Corre 100% local (sin envío de datos a internet) y separa explícitamente dos procesos:
1. **Limpieza estructural de metadatos (Obligatoria)**:
   * *Formatos soportados*: `PDF, DOCX, XLSX, JPG, PNG`.
   * *Qué elimina*: `EXIF, XMP`, autor/empresa, rutas internas de archivos, comentarios ocultos, historial de revisiones Office y miniaturas incrustadas. En PDFs reconstruye objetos para no dejar texto huérfano bajo rectángulos negros.
2. **Detección de datos personales visibles y minimización/pseudonimización (Asistida)**:
   * Detecta patrones locales configurables en archivos YAML desacoplados (Cédulas paraguayas, teléfonos, cuentas — fácilmente adaptables a otros países de América Latina) y muestra vista previa al usuario.
   * **Minimización primero**: Si bastan estadísticas o cifras totales, se prioriza la agregación sin identificadores derivados.
   * **Pseudonimización con HMAC-SHA256**: Solo se aplica cuando haga falta vincular registros entre entregas contables o auditorías. Usa una clave secreta local guardada cifrada offline y rotada por período fiscal; se documenta explícitamente el riesgo residual de correlación en muestras muy pequeñas.
3. **Manejo de errores y auditoría**:
   * Archivos dañados o protegidos con contraseña **nunca se omiten en silencio**: se rechazan explícitamente y quedan fuera del paquete de salida.
   * Emite un **reporte de sanitización** con hashes SHA-256 de entrada/salida y el detalle de campos eliminados.

### 3.4 Criterios de Elegibilidad para Migraciones Web
* **Califican para migrar a sitio estático**: Sitios institucionales, portales de noticias/artículos, observatorios de documentos y repositorios de informes.
* **Quedan fuera de migración estática**: Portales con áreas privadas / inicio de sesión complejo de usuarios, tiendas en línea (*e-commerce*) o bases de datos transaccionales interactivas en tiempo real. En esos casos se protege su plataforma actual (hardening WordPress/servidor) y se aseguran respaldos cifrados Restic sin forzar migración.
* **Funciones dinámicas en sitios migrados**: Formularios conectados a servicios externos seguros, búsqueda interna en cliente, mapa completo de redirecciones para conservar URLs anteriores y plantillas validadas bajo pautas de accesibilidad **WCAG AA**.

---

## 4. Matriz de Trazabilidad, Métricas Auditables, Entregables FOSS y Cadena de Suministro

### 4.1 Matriz: Problema → Vulnerabilidad → Control → Métrica Verificable (Sin Absolutos)

| Área Técnica / Problema | Vulnerabilidad Concreta | Control / Herramienta FOSS | Métrica Verificable de Éxito |
| :--- | :--- | :--- | :--- |
| **1. Suplantación de Correo y DNS** | Ausencia de validación criptográfica en DNS. | Asistente de configuración + DNSSEC, SPF (`-all`), DKIM y DMARC. | **100% de los dominios propios participantes** con SPF, DKIM y DMARC (`p=quarantine`/`reject`) validados y DNSSEC donde el registrador lo soporte. |
| **2. Compromiso de Cuentas** | Contraseñas débiles/compartidas; ausencia de 2FA. | Vaultwarden FOSS + activación guiada de 2FA (FIDO2 / TOTP). | **≥ 90% de cuentas administrativas críticas** protegidas con 2FA verificado y sin claves compartidas en texto plano. |
| **3. Ataques Web a CMS** | WordPress/MySQL sin parches en hosting compartido. | Migración a generador estático (sitios elegibles) + refuerzo y respaldos en no elegibles. | **100% de sitios migrados** sin servicios dinámicos expuestos en auditoría externa, y sitios no migrados con refuerzo y respaldos aplicados. |
| **4. Exposición de Metadatos y PII** | PDFs/fotos con EXIF, XMP, autores o datos visibles. | Módulo de sanitización local (metadatos + minimización/HMAC local). | **≥ 98% de archivos de prueba** sin metadatos residuales y **100% de archivos dañados/protegidos rechazados**. |
| **5. Pérdida de Datos** | Sin copias de seguridad cifradas fuera de sitio. | Agente Restic (AES-256) hacia nube cifrada independiente o nodo local + restauración guiada. | Backups automáticos verificados; **tiempo de recuperación medido en simulacro (RTO) ≤ 45 min** con verificación de integridad por hash. |
| **6. Bloqueo / Caída de Proveedor** | Dependencia de un solo CDN o DNS local. | Paquete estático portable + respaldo de zona DNS (*Tor/IPFS opcionales*). | **Redespliegue completo del sitio en otro VPS en ~30 min** durante simulacro de salida. |

### 4.2 Inventario de Entregables de Software (Código Nuevo vs. Integraciones FOSS)

| Entregable | Tipo | Descripción y Reutilización por Terceros |
| :--- | :--- | :--- |
| **Herramienta local de sanitización (`civicshield-sanitizer`)** | **Código nuevo** | CLI/UI web local offline para limpieza de metadatos (`PDF, DOCX, XLSX, JPG, PNG`), detección asistida de PII con reglas YAML, minimización/HMAC local y reporte SHA-256. |
| **Asistente de configuración y respaldos (`civicshield-cli`)** | **Código nuevo** | Asistente guiado para aplicar perfiles de seguridad, verificar DNS/DMARC/TLS, ejecutar backups Restic y guiar restauraciones paso a paso. |
| **Paquetes de despliegue (`civicshield-playbooks`)** | **Integración / IaC** | Playbooks Ansible y Docker Compose reproducibles para endurecimiento de servidores, Vaultwarden aislado, perfiles WordPress, servidor web y módulos condicionales Tor/IPFS. |
| **Plantilla de sitio estático accesible** | **Integración / Plantilla** | Plantilla WCAG AA (Astro/Hugo + editor visual sencillo) para sitios informativos, búsqueda en cliente, mapa de redirecciones y despliegue portable. |
| **Documentación abierta en español** | **Documentación** | Manuales de despliegue, threat model, arquitectura y guías de operación para personal no técnico. |
| **Informe de auditoría externa independiente** | **Validación externa** | Pentest de caja blanca/negra sobre sanitizador y paquetes de despliegue + acta de remediación del 100% de hallazgos críticos y altos. |

### 4.3 Licencias, Seguridad de Cadena de Suministro y Mantenimiento Post-OTF
* **Licencias**: Código fuente bajo **GPLv3** o **Apache 2.0**; documentación bajo **CC BY-SA 4.0**.
* **Cadena de suministro (*Supply Chain*)**: Repositorio versionado en GitHub con revisión de código obligatoria (*code review*), releases etiquetadas y verificables (`v1.0.0`), control automatizado de dependencias (`pip-audit`, `npm audit`, Trivy) y escaneo de secretos (`Gitleaks`) en CI, y política pública de reporte de vulnerabilidades (`SECURITY.md`) por canal cifrado (PGP).
* **Mantenimiento post-OTF (12 meses)**: **Impulsos Digitales** mantiene el repositorio durante **12 meses posteriores al cierre del contrato OTF** para revisión de dependencias, parches críticos de seguridad y gestión de contribuciones; cumplido ese plazo, queda abierto a mantenimiento comunitario, adopción por terceros o rondas de extensión. No se promete soporte operativo gratuito indefinido; las ONGs conservan configuraciones reproducibles a costo USD 0/mes en sitios estáticos (solo pagan su renovación anual de dominio ~USD 20/año).

---

## 5. Plan Técnico (8 Meses), QA/Pentest, Equipo y Presupuesto Consolidado

### 5.1 Cronograma Técnico en 4 Fases (8 Meses)

| Fase | Período | Actividades Técnicas Clave | Entregable Verificable |
| :--- | :--- | :--- | :--- |
| **Fase 1: Diseño Técnico y Línea Base** | Mes 1 | Auditoría técnica inicial de las 6–8 organizaciones piloto (DNS, correo, CMS, backups); cierre del Threat Model aplicado; definición de elegibilidad web y necesidad real de infraestructura (existente, VPS o nodo físico). | Informe de línea base + matriz de requisitos de despliegue. |
| **Fase 2: Desarrollo Core FOSS y QA** | Meses 2–4 | Desarrollo de los 3 núcleos (`sanitizer`, `cli`, `playbooks`, plantilla estática accesible); CI/CD con pruebas unitarias, integración y escaneo de dependencias/secretos. | Repositorio en GitHub con batería de pruebas automatizadas pasando. |
| **Fase 3: Despliegue Piloto y Simulacros** | Meses 5–6 | Despliegue en producción aislada en las 6–8 ONGs piloto; migraciones elegibles, DNS/DMARC/2FA, simulacros cronometrados de restauración (RTO ≤ 45 min) y feedback de usabilidad (SUS). | 6–8 entornos desplegados + informe de tiempos de recuperación medidos. |
| **Fase 4: Auditoría Externa y Cierre FOSS** | Meses 7–8 | Pentest independiente sobre sanitizador y paquetes de despliegue; remediación y re-testeo del **100% de hallazgos críticos y altos**; publicación del release estable `v1.0.0` y manuales en español. | Informe final de pentest + acta de remediación + Release público `v1.0.0`. |

### 5.2 Estrategia de Pruebas (QA) y Criterios de Aceptación
1. **Pruebas unitarias (`pytest`)**: Limpieza de metadatos, rechazo explícito de archivos corruptos/protegidos, hashes HMAC y reporte de sanitización.
2. **Pruebas de integración**: Flujo completo *Archivo original → Sanitizador → Compilación estática → Exportación*.
3. **Pruebas de instalación limpia (*clean-install*)**: Ejecución reproducible de Ansible y Docker desde cero en VMs limpias (Ubuntu LTS / Debian).
4. **Pruebas de restauración**: Eliminación controlada y restauración desde Restic en servidor limpio (**RTO ≤ 45 minutos**).
5. **Análisis de dependencias y configuraciones**: Escaneo continuo en CI + validación externa de DNS y certificados TLS.
6. **Pentest independiente**: Evaluación externa antes de `v1.0.0`. **Criterio de aceptación**: 100% de hallazgos Críticos o Altos remediados y re-testeados antes del cierre.

### 5.3 Estimación de Costos Exclusivamente Técnicos (Capa Ingeniería — 8 Meses)

| Perfil / Rubro Técnico | Dedicación Estimada | Responsabilidades Principales | Costo Estimado (USD) |
| :--- | :--- | :--- | :--- |
| **1. Technical Lead & Architect** *(Rodney Estigarribia / Impulsos Digitales)* | 25 hrs/sem × 32 sem (~800h × $28/h) | Arquitectura, Threat Model, desarrollo del sanitizador y asistente de despliegue, coordinación piloto, gestión de remediaciones del pentest y documentación técnica. | **USD 22,400.00** |
| **2. DevOps / Security Engineer** *(Soporte FOSS)* | 15 hrs/sem × 24 sem (~360h × $18/h) | Paquetes de despliegue (Ansible/Docker), automatización CI/CD, migraciones estáticas y soporte en despliegues piloto. | **USD 6,480.00** |
| **3. QA & Testing Specialist** *(Parcial)* | 10 hrs/sem × 12 sem (~120h × $18/h) | Pruebas de instalación limpia, archivos malformados, simulacros de restauración (RTO) y accesibilidad web WCAG AA. | **USD 2,160.00** |
| **4. Auditoría Externa / Pentest** | Contrato cerrado por entregable | Auditoría independiente de caja blanca/negra sobre sanitizador y paquetes de despliegue + re-testeo post-remediación. | **USD 3,500.00** |
| **5. Infraestructura de Pruebas y Hardware Condicional** | Reserva sujeta a diagnóstico inicial | Servidores de prueba para desarrollo y validación (USD 300) + reserva para nodos físicos o VPS iniciales solo si el threat model lo justifica (USD 1,500). | **USD 1,800.00** |
| **SUBTOTAL ESTIMADO CAPA TÉCNICA (8 MESES)** | **Ingeniería, QA, Auditoría y Testbed** | *(Base técnica cerrada; REPAR+ consolida sus rubros y la coordinación para el total OTF)* | **USD 36,340.00** |

### 5.4 Equipo y Recursos Humanos (Consolidado con REPAR+ — desde Dossier v2)
REPAR+ presenta el proyecto como organización sin fines de lucro; la coordinación general queda a cargo de Rodney Estigarribia. Las dedicaciones y costos marcados con `[Completar]` quedan por definir con REPAR+:

| Rol | Organización | Dedicación | Responsabilidades Principales | Costo (USD) |
| :--- | :--- | :--- | :--- | :--- |
| **Coordinación General** | `[Completar / Impulsos Digitales]` | `[Completar]` | Coordinación general del proyecto, seguimiento de entregables y cronograma, vínculo con OTF y REPAR+, reportes técnicos y de avance. | `[Completar]` |
| **Technical Lead & Architect (Rodney Estigarribia)** | Impulsos Digitales | 25 hrs/sem × 32 sem | Ver tabla 5.3. | USD 22,400.00 |
| **DevOps / Security Engineer** | Impulsos Digitales | 15 hrs/sem × 24 sem | Ver tabla 5.3. | USD 6,480.00 |
| **QA & Testing Specialist (Parcial)** | Impulsos Digitales | 10 hrs/sem × 12 sem | Ver tabla 5.3. | USD 2,160.00 |
| **Monitoreo y Evaluación (M&E)** | REPAR+ | `[Completar]` | Indicadores y metas, línea base y cierre, seguimiento de las métricas de la Sección 4.1. | `[Completar]` |
| **Comunicación** | REPAR+ | `[Completar]` | Difusión del proyecto y de las herramientas, materiales de capacitación, comunicación técnica con las organizaciones. | `[Completar]` |
| **Movilización y enlace con organizaciones** | REPAR+ | `[Completar]` | Convocatoria de las organizaciones piloto, formulario inicial y mesas de trabajo (Sección 6). | `[Completar]` |
| **Administración y finanzas** | REPAR+ | `[Completar]` | Gestión administrativa y financiera, rendición de cuentas y contrataciones. | `[Completar]` |

### 5.5 Presupuesto Consolidado OTF (desde Dossier v2)

| Rubro | Responsable | Dedicación | Detalle | Costo (USD) |
| :--- | :--- | :--- | :--- | :--- |
| **Capa técnica (Sección 5.3)** | Impulsos Digitales | 8 meses | Ingeniería, QA, auditoría externa y testbed. | **USD 36,340.00** |
| **Coordinación General** | Impulsos Digitales | `[Completar]` | Ver Sección 5.4. | `[Completar]` |
| **Monitoreo y Evaluación** | REPAR+ | `[Completar]` | Ver Sección 5.4. | `[Completar]` |
| **Comunicación** | REPAR+ | `[Completar]` | Ver Sección 5.4. | `[Completar]` |
| **Movilización** | REPAR+ | `[Completar]` | Ver Sección 5.4. | `[Completar]` |
| **Administración** | REPAR+ | `[Completar]` | Ver Sección 5.4. | `[Completar]` |
| **Contingencia** | Ambos | — | Margen estimado de ~10% sobre la capa técnica (a validar). | **~USD 3,660.00** |
| **TOTAL PRESUPUESTO OTF** | — | — | Se calculará al completar los rubros anteriores. | **`[Completar]`** |

---

## 6. Estrategia de Levantamiento de Evidencia y Matriz de Cohorte Piloto

### 6.1 Por qué es decisivo ante OTF
En los rechazos previos (`#23702` y `#24020`), OTF señaló falta de evidencia concreta de amenazas técnicas desde comunidades en terreno. Evitamos una encuesta sociológica genérica y ejecutamos un **diagnóstico técnico ágil en 2 pasos** que entrega estadísticas reales de Paraguay, citas testimoniales sanitizadas y el compromiso formal de la cohorte piloto (cartas de interés/endoso).

### 6.2 Paso 1: Formulario Inicial (5 minutos)
Dirigido a referentes de comunicación, administración o dirección de las organizaciones convocadas:
1. **Su sitio web y funciones**: ¿Con qué está hecho el sitio web de la organización y tiene área privada con inicio de sesión de usuarios, pagos o tienda? *(WordPress / Wix o similar / HTML estático / No tenemos sitio web propio / No sé — más casilla para login o tienda)*.
2. **Hosting, dominio y administración**: ¿Dónde está alojada la página web, quién se encarga de renovar el dominio (`.org.py` u otro) y quién administra hoy la web y los correos en el equipo?
3. **Seguridad de accesos (2FA)**: ¿Para entrar a los correos institucionales y a las redes sociales se pide siempre un segundo paso (2FA)? *(Sí, en todas / Solo en algunas / En ninguna / No sé)*.
4. **Incidentes en los últimos 18 meses**: ¿Les pasó alguna de estas cosas recientemente? *(Múltiple: Intentos de acceso no autorizado o hackeo / Caída del sitio durante campañas / Correos falsificados en nombre de la ONG / Pérdida de documentos por falta de backups / Ninguna)*.
5. **Datos en documentos públicos**: Cuando publican balances, memorias o informes (PDF, Word, Excel o imágenes), ¿suelen aparecer nombres de personas asistidas, cédulas o facturas escaneadas? *(Sí / No / Lo estamos evaluando — más casillas de formatos)*.
6. **Interés en el programa piloto**: ¿Les interesaría recibir gratis un diagnóstico técnico, ayuda para proteger sus cuentas y correos, y acompañamiento para tener una infraestructura más segura? *(Sí, definitivamente / Tal vez, queremos más información / No por ahora)*.

### 6.3 Paso 2: Mesa de Trabajo Virtual (45 minutos)
Reunión virtual conjunta con directores de las organizaciones seleccionadas:
* **Apertura y presentación (10 min)**: Presentación de CivicShield Py por REPAR+ e Impulsos Digitales.
* **Charla técnica con Rodney (25 min)** — 4 preguntas concretas:
  1. *Impacto real de incidentes*: "Según lo que indicaron en el formulario, ¿cómo afectó ese incidente a su trabajo o publicaciones y cuánto tardaron en recuperarse?"
  2. *Flujo de documentos*: "¿Cómo limpian hoy los datos de personas antes de publicar informes, y necesitan mantener códigos de seguimiento entre entregas o solo cifras totales?"
  3. *Infraestructura física y riesgo de bloqueo*: "¿Trabajan en oficina física con internet estable o en remoto? ¿Alguna vez les suspendieron un sitio, dominio o cuenta por presión externa?"
  4. *Operación futura*: "¿Quién del equipo quedaría a cargo de usar el sanitizador y actualizar la web tras el proyecto?"
* **Cierre y compromiso (10 min)**: Confirmar participación formal en la Cohorte Piloto y pasos siguientes.

### 6.4 Lista de Organizaciones Candidatas y Plan de Intervención por Niveles
Se sugiere un grupo diverso de **6 a 8 organizaciones**: colectivo LGBTIQ+, medio de investigación independiente, observatorio anticorrupción, colectivo de mujeres, organización indígena/territorial y red de litigio estratégico en DDHH.

| ID | Organización / Colectivo (Completar con Hugo) | Contacto / Referente | Rubro / Perfil | Stack Actual / Brechas (Por relevar) |
| :--- | :--- | :--- | :--- | :--- |
| **O1** | `[Completar nombre / perfil]` | `[Nombre / Email]` | `[Completar]` | `[Por relevar en formulario]` |
| **O2** | `[Completar nombre / perfil]` | `[Nombre / Email]` | `[Completar]` | `[Por relevar en formulario]` |
| **O3** | `[Completar nombre / perfil]` | `[Nombre / Email]` | `[Completar]` | `[Por relevar en formulario]` |
| **O4** | `[Completar nombre / perfil]` | `[Nombre / Email]` | `[Completar]` | `[Por relevar en formulario]` |
| **O5** | `[Completar nombre / perfil]` | `[Nombre / Email]` | `[Completar]` | `[Por relevar en formulario]` |
| **O6** | `[Completar nombre / perfil]` | `[Nombre / Email]` | `[Completar]` | `[Por relevar en formulario]` |
| **O7** | `[Opcional - Completar]` | `[Nombre / Email]` | `[Completar]` | `[Por relevar en formulario]` |
| **O8** | `[Opcional - Completar]` | `[Nombre / Email]` | `[Completar]` | `[Por relevar en formulario]` |

**Intervención por niveles según diagnóstico**:
* **Nivel 1 (100% de la cohorte)**: Higiene digital esencial — 2FA FIDO2/TOTP, Vaultwarden, auditoría y configuración de SPF/DKIM/DMARC/DNSSEC.
* **Nivel 2 (Organizaciones con publicaciones web)**: Portal estático portable (USD 0/mes) o endurecimiento WordPress + herramienta local de sanitización y backups cifrados Restic.
* **Nivel 3 (Solo alto riesgo validado por Threat Model)**: Nodo físico cifrado con LUKS y/o publicación en Tor (`.onion`) / IPFS.

---

## 7. Pendientes Abiertos para Cierre con Hugo González / REPAR+

1. **Misión institucional de REPAR+**: Completar la descripción oficial en la ficha de alianza y el resumen ejecutivo (`[completar misión institucional]`).
2. **Validación del Presupuesto Total OTF (Secciones 5.4 y 5.5)**: El subtotal de la capa técnica (USD 36,340) cuadra con sus rubros (`22,400 + 6,480 + 2,160 + 3,500 + 1,800`). El "~USD 40,000" equivale a ese subtotal más ~USD 3,660 de contingencia (≈10%, a confirmar). Falta sumar y validar con Hugo los montos y dedicaciones de **Coordinación General**, **M&E**, **Comunicación**, **Movilización** y **Administración**.
3. **Cohorte piloto (6–8 ONGs)**: Confirmar nombres/contactos en la tabla `O1`–`O8`, distribuir el formulario de 5 minutos y agendar la mesa de trabajo virtual de 45 minutos.
4. **Casos locales concretos**: Documentar si REPAR+ conoce casos directos recientes de dominios suspendidos en NIC-PY, bloqueos, hackeos o *doxxing* sufridos por organizaciones aliadas para reforzar la evidencia de la *Concept Note*.

---

# PARTE II — CONTEXTO ESTRATÉGICO, CRITERIOS OFICIALES OTF Y LECCIONES APRENDIDAS

## 8. Criterios Oficiales del OTF Application Guidebook y Gate Pre-Entrega

Referencias oficiales utilizadas por REPAR+ como filtro obligatorio:
* **General Funding Guidelines**: https://docs.opentech.fund/otf-application-guidebook/general-funding-guidelines
* **Digital Security Support Guidance**: https://docs.opentech.fund/otf-application-guidebook/topical-guidance/digital-security-capacity-building-criteria
* **Appendix I — IFF Concept Note Guide**: https://docs.opentech.fund/otf-application-guidebook/appendix-i-concept-note-guide

### 8.1 Reglas Clave del Guidebook
* **Filtro de misión**: Apoyar tecnologías abiertas y comunidades para incrementar la libertad de expresión, **eludir la censura y obstruir la vigilancia represiva**.
* **4 Categorías del IFF**: (1) *Technology Development*, (2) *Applied Research* (que alimente herramientas), (3) *Digital Security* (impacto sistémico, no consultorías aisladas), (4) *Community Convenings*.
* **Prohibiciones expresas (Inelegibles)**: Conectividad/ICT4D; **análisis jurídico o incidencia política (*policy advocacy*)**; **capacitaciones aisladas (*one-off trainings*) o fortalecimiento institucional interno como resultado principal**. *(Emergencias puntuales van al Rapid Response Fund, no al IFF).*
* **6 Secciones de la Concept Note**: (1) *Project Summary* (1–3 oraciones), (2) *Problem Statement*, (3) *Project Form & Activities*, (4) *Existing & Complementary Efforts*, (5) *Beneficiaries & Location*, (6) *Team Qualifications*.

### 8.2 Gate de Revisión Pre-Entrega (5 Reglas Obligatorias)
- [x] **Libre de *policy advocacy*, análisis jurídico y cumplimiento administrativo de la Ley 7363.**
- [x] **Presentado como producto FOSS estructural para el ecosistema**, usando las 6–8 ONGs como cohorte de validación técnica.
- [x] **Justifica claramente la innovación de software** frente a instalar herramientas existentes por separado.
- [x] **Entregables técnicos verificables** vinculados al contrato por entregables de OTF (sin overhead genérico).
- [ ] **Evidencia empírica de campo levantada y presupuesto consolidado con REPAR+** para volcar directamente a los 6 puntos de la *Concept Note Guide*.

---

## 9. Análisis Forense de Propuestas Rechazadas (#23702 y #24020) y Checklist Anti-Rechazo

### 9.1 Caso 1: Solicitud `#23702` (IFF-2026-09)
* **Título**: *Digital Resilience Against Targeted Digital Repression in Paraguay* | **Monto**: USD 193,000 | **Duración**: 12 meses (*Applied Research*).
* **Alcance**: Mapeo de amenazas a 50 activistas/periodistas y evaluación de 3–5 herramientas FOSS existentes.
* **Feedback oficial de OTF**: *"This application lacks a detailed problem statement describing the specific technical, state-sponsored threats currently faced by activists on the ground. Successful applications typically include concrete examples of the censorship and surveillance techniques being examined, along with a narrowly scoped set of activities..."*
* **Causas del rechazo**: (1) Consultoría de encuestas sin desarrollo de código ni intervención técnica; (2) presupuesto desproporcionado (USD 193k frente a historial institucional de USD 10k–20k); (3) amenazas genéricas sin aislar vectores técnicos concretos.

### 9.2 Caso 2: Solicitud `#24020` (IFF-2026-10)
* **Título**: *Mapping State-Sponsored Digital Surveillance Threats in Paraguay* | **Monto**: USD 180,000 | **Duración**: 12 meses (*Applied Research*).
* **Alcance**: Mapeo de vigilancia estatal (monitoreo RRSS caso Gen Z y cámaras de reconocimiento facial en Asunción) con 15–20 entrevistas.
* **Feedback oficial de OTF**: Prioriza proyectos que aborden brechas informadas por comunidades/desarrolladores, ofrezcan **contribuciones significativas y sostenibles a herramientas open-source** (*"meaningful and sustainable contributions to existing open-source tools or components"*) y presenten un enfoque creíble de implementación.
* **Causas del rechazo**: (1) Cero aporte a software libre (solo informes/PDFs); (2) relación costo/beneficio insostenible (~USD 9,000 por entrevista); (3) fuera del mandato de elusión de censura (*circumvention*).

### 9.3 Checklist Preventivo Anti-Rechazo OTF (8 Puntos)
1. **Contribución tangible FOSS**: Código nuevo, repositorio auditable y licencia abierta.
2. **Foco en elusión de censura, privacidad o resiliencia de red**: Resuelve ataques, suplantación, filtración de metadatos o caídas de disponibilidad.
3. **Presupuesto proporcional**: Acotado (rango USD 35k–55k) y ejecución realista de 6–8 meses.
4. **Problema técnico específico con evidencia**: Datos verificables + relevamiento técnico directo en Paraguay.
5. **Capacidad técnica comprobable**: Socio técnico solvente (Impulsos Digitales) con arquitectura y pruebas definidas.
6. **Involucramiento comunitario real**: Cohorte piloto real de 6–8 ONGs desde el inicio.
7. **Sostenibilidad post-fondos**: Repositorio vivo en GitHub + hosting USD 0/mes para beneficiarias.
8. **No duplicación**: Diferenciación y complementariedad clara frente a actores como TEDIC y herramientas aisladas.

---

## 10. Benchmark de Proyectos Aprobados por OTF (Deflect, Tella, OONI, CENO)

| Proyecto | Organización | Pilar OTF | Solución Financiada | Por qué lo aprobó OTF |
| :--- | :--- | :--- | :--- | :--- |
| **Deflect** (`deflect.ca`) | eQualitie | *Tech Development / Digital Security* | Red Anycast y mitigación DDoS 100% FOSS (EDGECache, Nginx, BGP Anycast, TLS automático) para medios y ONGs. | Problema directo de infraestructura, código auditable, impacto cuantitativo medible. |
| **Tella** (`tella-app.org`) | Horizontal | *Technology Development* | App móvil open-source cifrada para documentar DDHH, con camuflaje de calculadora y PIN de destrucción (*duress PIN*). | Software directamente usable en terreno, auditorías independientes, diseño centrado en riesgo. |
| **OONI** (`ooni.org`) | Tor Project / OONI | *Applied Research / Tooling* | Sondas FOSS (`OONI Probe`) y plataforma de datos abiertos (`OONI Explorer`) para medir bloqueos DNS, SNI y throttling. | Investigación aplicada basada en código y datos reproducibles, no encuestas sociológicas. |
| **CENO Browser** (`censorship.no`) | eQualitie | *Tech Development / Circumvention* | Navegador móvil P2P (BitTorrent/Ouinet) que comparte sitios en caché cifrada durante cortes de internet. | Innovación open-source de elusión directa de censura con impacto comunitario. |

**Patrón ganador común**: Ingeniería aplicada + software libre desplegable en GitHub + métricas cuantitativas verificables + alianza entre organización con arraigo en DDHH (REPAR+) y equipo técnico con capacidad comprobada (Impulsos Digitales).

---

## 11. Historial de Devoluciones Oficiales de Hugo González

### 11.1 Devolución 1 — Orientaciones Iniciales (Noviembre 2026)
* **Decisión central**: Tomar **CivicShield Py** como columna vertebral para OTF e integrar de CivicVault únicamente los módulos FOSS justificados por un threat model y evidencia real de las organizaciones piloto.
* **Regla de oro**: *"Primero demostrar el problema técnico y el modelo de amenaza; después justificar cada tecnología propuesta."*
* **6 ajustes exigidos**: Separar hechos de hipótesis; no depender de la Ley 7363; no llamar "inatacable" a ninguna infraestructura; precisar anonimización vs. pseudonimización; justificar Tor/IPFS/Onionbalance/nodos; incluir validación independiente (pentest/auditoría).
* Planteó el cuestionario de **39 preguntas** (ver Sección 12).

### 11.2 Devolución 2 — Observaciones sobre Dossier v2 y 5 Productos Clave (Noviembre 2026)
* **Cambio estratégico clave**: **CivicShield Py debe ser 100% autosuficiente en OTF**, sin depender de cofinanciamiento paralelo. Los USD 45,000 fueron referencia inicial, no techo artificial: Rodney cierra primero la capa técnica y REPAR+ consolida el presupuesto total.
* **Las 15 observaciones técnicas prioritarias (todas incorporadas en la Parte I)**:
  1. Definir CivicShield como producto concreto (1 pág.).
  2. Acotar MVP a 3 núcleos (Tor/IPFS/nodos como opcionales).
  3. Entregar arquitectura técnica, flujo de datos y aislamiento entre ONGs.
  4. Formalizar Threat Model (sin atribuir ataques al Estado sin evidencia).
  5. Justificar cada tecnología desde la amenaza.
  6. Demostrar valor diferencial frente a instalar herramientas sueltas.
  7. Especificar con precisión el sanitizador (formatos, metadatos vs. PII visible, errores, reporte).
  8. Revisar pseudonimización HMAC (minimización/agregación primero, rotación de llaves, riesgo residual).
  9. Eliminar métricas absolutas (*"0 spoofing"*, *"100% disponibilidad"*).
  10. Definir estrategia de pruebas QA, pentest y criterios de aceptación.
  11. Asegurar prácticas de cadena de suministro (*supply chain* y `SECURITY.md`).
  12. Definir licencias FOSS y plan realista de mantenimiento post-OTF.
  13. Separar hardware esencial de conveniente (no asumir 8 Mini-PCs por defecto).
  14. Resolver dependencia de proveedores externos (rutas de salida para Cloudflare/GitHub).
  15. Definir criterios de elegibilidad para migraciones web a estático.
* **Los 5 productos concretos solicitados a Rodney (cerrados en Parte I)**: (1) Descripción MVP 1 pág., (2) Diagrama arquitectura y flujo de datos, (3) Tabla amenazas/controles/riesgos residuales, (4) Lista de entregables FOSS, (5) Plan técnico de desarrollo, pruebas y mantenimiento.

---

## 12. Respuestas Técnicas al Cuestionario de 39 Preguntas de Hugo

*(Síntesis completa de las 39 respuestas elaboradas por Rodney Estigarribia como base de formulación; en caso de ajustes posteriores de v2.1, rigen los criterios vigentes de la Parte I — p. ej. RTO ≤ 45 min, hardware condicional y 100% autosuficiencia en OTF).*

### Bloque A — Problema Técnico y Evidencia (P1–P6)
* **P1 (Problema técnico exacto)**: ONGs y medios en Paraguay operan sobre infraestructura frágil (CMS dinámicos expuestos, DNS/correo sin SPF/DKIM/DMARC, sin 2FA ni backups cifrados fuera de sitio), expuestos a toma de cuentas, DDoS, spoofing y fuga de metadatos sin capacidad técnica local de respuesta.
* **P2 (Incidentes en Paraguay)**: Phishing y compromiso de cuentas; spoofing de correo; vulneración/defacement de WordPress; publicación de PDFs con metadatos/PII; DDoS durante campañas; pérdida de datos por falta de backups. *(Espacio abierto para casos adicionales de REPAR+).*
* **P3 (Evidencia)**: Estudio TEDIC/CODEHUPY/Karisma (130 encuestas: 94.6% sin protocolos ni registros; >38% hackeos), 18 casos asistidos por línea de ayuda TEDIC (2024–2025), ABC Color (ola defacement 2025), CIVICUS Monitor ("Obstructed", 52/100) + relevamiento propio de campo pendiente.
* **P4 (Adversarios)**: Actores estatales/seguridad (OSINT, telcos, biometría), grupos coordinados/partidarios (acoso, doxxing, DDoS), atacantes oportunistas (escaneo WordPress/cPanel), puntos de falla de infraestructura/telcos (DNS `.py`).
* **P5 (Bloqueos verificables)**: No hay filtrado IP nacional sistemático (tipo Great Firewall); los riesgos verificables son caídas por DDoS, disputas registrales en NIC-PY y bajas coordinadas en redes. Se trata como contingencia preventiva salvo casos concretos que aporte REPAR+.
* **P6 (Impacto en DDHH)**: Autocensura, parálisis operativa de organizaciones pequeñas y riesgo de pérdida de archivos de documentación de DDHH.

### Bloque B — Usuarios y Cohorte Piloto (P7–P11)
* **P7 (6–8 organizaciones piloto)**: A confirmar con Hugo (`O1`–`O8` en Sección 6.4).
* **P8–P9 (Stack actual y brechas reales)**: A tabular sin inventar datos a partir del formulario de 5 min y la mesa virtual.
* **P10 (Activos prioritarios)**: Correos y redes institucionales, documentos con datos de personas asistidas/testimonios, portales web públicos y control de dominio/DNS.
* **P11 (Capacidad técnica post-proyecto)**: Baja o nula en DevOps dedicado → diseño con interfaces sencillas, hosting estático USD 0/mes y mantenimiento mínimo.

### Bloque C — Arquitectura y Decisiones Técnicas (P12–P20)
* **P12 (Arquitectura completa)**: 3 núcleos esenciales (Sanitizador local; Identidad/Correo/DNS/Web; Backups Restic y recuperación) + Capa 4 condicional (Tor/IPFS/hardware LUKS).
* **P13 (Por qué estático)**: Elimina MySQL/PHP en servidor público (cierra inyección SQL, RCE y fuerza bruta `/wp-admin`), reduce superficie de ataque y lleva el hosting a USD 0/mes.
* **P14 (Riesgos residuales del sitio estático)**: Phishing a cuentas GitHub/Cloudflare, malware local del editor, secuestro de dominio en NIC-PY, vulnerabilidades en dependencias de build y error humano al publicar sin sanitizar.
* **P15 (Funcionamiento del sanitizador)**: 100% local offline (Python/UI local); limpia metadatos (EXIF, XMP, autores, rutas, revisiones) y detecta patrones paraguayos (Cédulas, teléfonos, cuentas) mediante YAML.
* **P16 (Anonimización vs. pseudonimización)**: Prioriza agregación/minimización; cuando se exige vinculación contable entre entregas usa pseudonimización determinista **HMAC-SHA256** con clave secreta local offline rotada por período fiscal.
* **P17 (Función de Tor `.onion`)**: Módulo condicional para ruta alternativa ante suspensión/bloqueo de `.org.py` y autohospedaje sin IP pública ni apertura de puertos en router.
* **P18 (Función de IPFS)**: Módulo condicional para almacenamiento P2P inmutable por hash (CID) **exclusivamente para contenido 100% público y sanitizado** (jamás datos personales o revocables).
* **P19 (Función de Onionbalance)**: Módulo condicional que respalda una misma dirección `.onion` con múltiples servidores para evitar caídas ante cortes de luz o internet.
* **P20 (Mini-PCs / Hardware)**: Condicional según diagnóstico (no 8 por defecto). Aporta soberanía local y backups/Vaultwarden sin costos mensuales; protegido con cifrado de disco completo **LUKS** y revocación de llaves.

### Bloque D — Innovación FOSS y Valor para OTF (P21–P25)
* **P21 (Desarrollo propio vs. reuso)**: ~60% reuso FOSS (Nginx Alpine, Vaultwarden, Restic, Astro/Hugo, Tor/IPFS opcionales) + ~40% desarrollo propio e integración (Sanitizador local, CLI/asistente de configuración y restauración, playbooks opinados Ansible/Docker).
* **P22 (Brecha no cubierta)**: Las suites corporativas son inaccesibles por costo y las guías en PDF son solo teoría; CivicShield entrega infraestructura automatizada, preconfigurada y gratuita de operar.
* **P23 (Artefactos FOSS)**: Repositorio GitHub, imágenes Docker (GHCR/Docker Hub), paquete Python (PyPI), guías en español y plantillas Ansible/Docker/web estática.
* **P24 (Licencia y vulnerabilidades)**: **GPLv3** o **Apache 2.0** (código) + **CC BY-SA 4.0** (docs), `SECURITY.md` y reporte cifrado PGP.
* **P25 (Reutilización regional)**: Reglas locales de PII desacopladas en YAML para adopción directa en Bolivia, Perú, Centroamérica u otros países.

### Bloque E — Validación, Métricas y Ejecución (P26–P30)
* **P26–P28 (Métricas, pruebas y criterios de éxito)**: Ver tablas y criterios en Secciones 4.1 y 5.2 (100% dominios con DMARC validado, ≥ 90% cuentas con 2FA, ≥ 98% sanitización verificada, RTO ≤ 45 min, ≥ 2 miembros capacitados por ONG, 100% hallazgos Críticos/Altos del pentest remediados).
* **P29 (Feedback de usuarios)**: Encuesta estandarizada **System Usability Scale (SUS)** + entrevistas semi-estructuradas sobre tiempo de publicación y barreras.
* **P30 (Secuencia 8 meses)**: Mes 1 línea base → Meses 2–4 desarrollo FOSS/QA → Meses 5–6 piloto/simulacros → Meses 7–8 pentest externo, remediación y `v1.0.0`.

### Bloque F — Equipo, Presupuesto y Sostenibilidad (P31–P36)
* **P31–P33 (Roles)**: Rodney (Technical Lead & Coordinación General) + DevOps/Security + QA + Pentester externo independiente + equipo REPAR+ (gobernanza, salvaguardas, movilización, M&E, comunicación, administración).
* **P34 (Presupuesto)**: Capa técnica USD 36,340 + contingencia ~USD 3,660 + rubros REPAR+ a consolidar (ver Sección 5.5).
* **P35–P36 (Costos post-OTF y mantenimiento)**: Hosting estático USD 0/mes; dominio anual (~USD 20/año) a cargo de cada ONG; Impulsos Digitales mantiene el repositorio FOSS por 12 meses post-cierre.

### Bloque G — Prueba Final de Encaje IFF (P37–P39)
* **P37 (¿Funciona sin mencionar Ley 7363?)**: **Sí**, es un proyecto puro de seguridad digital, privacidad y libertad de expresión frente a hackeos, spoofing y pérdida de datos.
* **P38 (Cadena causal única)**: Ver Sección 1.2.
* **P39 (Tesis central verificable)**: *"El 94.6% de las organizaciones de derechos humanos en Paraguay carece de protocolos técnicos de seguridad y opera sitios web vulnerables con DNS/correo desprotegidos; CivicShield Py reduce esa superficie de ataque mediante controles verificables de código abierto y rutas resilientes de publicación que garantizan que sus voces permanezcan en línea de forma segura."*

---

# PARTE III — FINANCIAMIENTO PARALELO, SECUENCIAMIENTO Y ARCHIVO TÉCNICO DE REFERENCIA

## 13. Catálogo de Donantes Paralelos e Iniciativa Separada (Ley 7363 / Componente B)

> **Nota estratégica vigente**: Esta línea queda **completamente separada de CivicShield Py / OTF**. Se conserva como cartera lista para activar si REPAR+ decide impulsar un proyecto paralelo de adecuación institucional, legal y transparencia activa ante la Ley 7363 (~USD 30,000 / 6 meses).

### 13.1 Cinco Donantes Ideales para Iniciativas Cívicas / Ley de ONGs

| Donante | Programa / Línea | Ventana | Rango Típico | Encaje Específico |
| :--- | :--- | :--- | :--- | :--- |
| **1. National Endowment for Democracy (NED)** | *Latin America and the Caribbean Program* (`ned.org/apply-for-a-grant/`) | Trimestral (mar, jun, sep, dic) | **USD 25,000 – 50,000** | Fortalecimiento de sociedad civil y transparencia activa frente a leyes restrictivas ("agentes extranjeros"). |
| **2. Lifeline Embattled CSO Assistance Fund** | Consorcio Freedom House + ICNL + Front Line Defenders + CIVICUS (`freedomhouse.org`) | Permanente (*rolling basis*) | **USD 15,000 – 35,000** | *Resiliency Grants* y *Advocacy Grants* creados específicamente contra el cierre legal del espacio cívico. |
| **3. Open Society Foundations (OSF)** | *LAC / Civic Space and Human Rights* (`opensocietyfoundations.org/grants`) | Según convocatoria / invitación | **USD 30,000 – 60,000** | Defensa de organizaciones de DDHH frente a estigmatización, criminalización y persecución regulatoria. |
| **4. Delegación de la Unión Europea en Paraguay** | *Programa Temático CSO / EIDHR* (`eeas.europa.eu/delegations/paraguay_es`) | Anual (publicada en Asunción) | **EUR 20,000 – 50,000+** | Fortalecimiento operativo e incidencia de la sociedad civil paraguaya y transparencia democrática. |
| **5. Embajada de EE.UU. en Paraguay** | *Public Diplomacy Small Grants Program* (`py.usembassy.gov`) | Anual con cortes trimestrales | **USD 15,000 – 40,000** | Transparencia, rendición de cuentas, estado de derecho y libertad de prensa en Paraguay. |

### 13.2 Referencia de Presupuesto y Rol de Impulsos Digitales si se Activa el Componente B (USD 30,000)
En una iniciativa paralela de portales de transparencia activa para 10–15 ONGs:
* **Impulsos Digitales (~USD 14,000 / ~47%)**: Desarrollo web y personalización de plantillas de rendición de cuentas (USD 8,500) + Capacitación técnica y guías de autogestión (USD 3,500) + Soporte/mesa de ayuda 6 meses y ciberhigiene básica (USD 2,000).
* **REPAR+ (~USD 16,000 / ~53%)**: Asesoría jurídica y contable Ley 7363 (USD 5,000) + Coordinación y enlace con ONGs (USD 4,500) + Logística de talleres y viáticos (USD 3,500) + Administración y auditoría externa (USD 3,000).

---

## 14. Dinámica de Secuenciamiento OTF y Parámetros Originales de REPAR+

### 14.1 Dinámica de Ventanas de OTF
* **Admisión continua (*Rolling Submissions*)**: OTF evalúa *Concept Notes* (2–3 páginas) en ciclos bimestrales (~1 ene, 1 mar, 1 may, 1 jul, 1 sep, 1 nov).
* **Respuesta rápida**: Dictamen (*Determination*) en **4 a 6 semanas**.
* **Cultura de re-postulación**: OTF alienta explícitamente a re-enviar con los ajustes del feedback en el siguiente ciclo bimestral.
* **Ventaja de Proof of Concept (PoC)**: Incluir un enlace a un repositorio GitHub preliminar con PoC funcional mínima (plantilla estática + prototipo sanitizador + compose) refuerza la credibilidad técnica desde la *Concept Note*.

### 14.2 Parámetros Iniciales y Estructura Sugerida por REPAR+
* **Enlaces OTF**: https://www.opentech.fund/funds/ | https://www.opentech.fund/funds/internet-freedom-fund/
* **Referencia inicial de Hugo**: ~USD 40,000 (posteriormente aclarado como referencia base, no techo artificial) y 6–8 meses de duración.
* **Perfiles institucionales y rubros contemplados por REPAR+**: Dirección Ejecutiva, Coordinación General, Investigador/Arquitecto técnico, M&E, Comunicación, Oficial de Movilización, Asesoría Jurídica *(fuera de OTF si es Ley 7363)*, Administración/Contabilidad, talentos técnicos adicionales; rubros comunitarios posibles (talleres, movilización/viáticos, materiales gráficos/guías y activaciones en eventos cívicos como el Festival del Orgullo — siempre vinculados a entregables elegibles por OTF).

---

## 15. Archivo Técnico de Referencia: Módulos CivicVault Py y Opciones en Reserva

*(Material técnico preservado de las fases de ideación inicial — Propuesta 1 CivicVault Py, Opción A Mirroring Puro y Opción F Hardening Puro — cuyos módulos útiles fueron absorbidos de forma condicional dentro de CivicShield Py).*

### 15.1 Catálogo de Modalidades de Despliegue para ONGs (Opciones A, B y C)

| Criterio | Opción A: Nube Serverless Gratuita | Opción B: Servidor VPS Propio | Opción C: Nodo Físico Local en Oficina |
| :--- | :--- | :--- | :--- |
| **Costo Recurrente** | **USD 0 / mes** | **USD 3.50 – 5.00 / mes** (Hetzner/DO) | **USD 0 / mes** (hardware local) |
| **¿Requiere Docker?** | No | Sí (Docker Compose) | Sí (Docker Compose) |
| **Resiliencia / Espejo** | CDN global (Cloudflare/GitHub Pages) + IPFS opcional | Nginx + Tor `.onion` 24/7 | Tor `.onion` local sin abrir puertos en el router |
| **Perfil recomendado** | ONGs pequeñas sin presupuesto TI | ONGs medianas que requieren soberanía de servidor | ONGs en alto riesgo con sede física e internet estable |

### 15.2 Plantilla Base Docker Compose (Módulo Condicional ClearNet + Tor, < 50 MB RAM)

```yaml
# Plantilla de referencia para despliegue aislado Nginx Alpine + Tor Hidden Service
version: '3.8'

services:
  web:
    image: nginx:alpine
    restart: always
    volumes:
      - ./sitio-estatico:/usr/share/nginx/html:ro
    networks:
      - civicshield-net

  tor:
    image: goldy/tor-hidden-service:latest
    restart: always
    environment:
      WEB_SERVICE_HOST: web
      WEB_SERVICE_PORT: 80
    volumes:
      - ./tor-keys:/var/lib/tor/hidden_service/
    networks:
      - civicshield-net

networks:
  civicshield-net:
    driver: bridge
```

*Consumo aproximado*: Nginx Alpine (~10–15 MB RAM) + Tor (~20–30 MB RAM) = **< 50 MB RAM total**.

### 15.3 Patrones de Supervivencia Distribuida y Guía de Hardware OTF (Uso Condicional)
* **Red de Nodos Guardianes (IPFS Pinning Cluster)**: Replicación cruzada de paquetes estáticos públicos firmados entre nodos guardianes (REPAR+, Impulsos Digitales y ONGs con nodo) para sobrevivir a cortes de red o bajas de hosting.
* **Onionbalance**: Múltiples servidores respaldando una misma dirección `.onion` para continuidad ante cortes eléctricos o de ISP.
* **Criterio OTF para compra de hardware**:
  * ❌ **No elegible**: Laptops, monitores, teléfonos o impresoras de uso genérico de oficina.
  * ✅ **Elegible (solo si el Threat Model lo justifica)**: *Dedicated Civic Appliance Nodes / Hardware de Testbed* (ej. Mini-PCs Intel N100 o Raspberry Pi 5 con SSD/LUKS, ~USD 200–250 c/u), acotado a un porcentaje bajo (~4–5% del proyecto) y reservado en el presupuesto técnico actual dentro de los USD 1,800 condicionales.

### 15.4 Trazabilidad de Ideas Iniciales Archivadas
* **Propuesta 1 — CivicVault Py (Archivada / Absorbida)**: Nació combinando cumplimiento ante la Ley de Control de ONGs + sanitización + estáticos + Tor/IPFS. Se archivó como narrativa principal para evitar riesgo de descarte temático en OTF; sus módulos técnicos (SSG, sanitizador, modalidades A/B/C y resiliencia Tor/IPFS) se absorbieron en **CivicShield Py**.
* **Opción A Original — Resilience & Mirroring Node Automation**: Espejado automatizado en IPFS/Tor y rotación DNS para medios independientes. Absorbida como Capa 4 condicional en CivicShield Py.
* **Opción F Original — Hardening y Continuidad Operativa**: Auditorías DNS/correo, Vaultwarden + 2FA, hardening Linux y backups Restic con framework IaC abierto. Convertida en la columna vertebral (Núcleos 2 y 3) de **CivicShield Py**.
