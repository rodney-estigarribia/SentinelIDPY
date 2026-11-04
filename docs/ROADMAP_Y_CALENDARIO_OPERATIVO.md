# Calendario Operativo & Roadmap de Seguimiento — SentinelIDPY

Este documento registra los hitos operativos, fechas de seguimiento de prospectos satélite, auditorías técnicas de WordPress y la conciliación financiera periódica de la agencia.

---

## 1. Calendario de Seguimiento Inmediato

| Fecha | Área / Hito | Responsable | Estado | Tareas Clave |
| :--- | :--- | :---: | :---: | :--- |
| **Sábado 24 / Domingo 25 Octubre 2026** | **Monitoreo Técnico WordPress & Backups** | Técnico (Rodney / Martín) | 🟡 Agendado | - Revisar `/updates` (12 updates: 5 plugins, 7 traducciones).<br>- Verificar salud y reportes de Wordfence (`/security`).<br>- Comprobar copias de seguridad cPanel/UpdraftPlus en IDPY Admin, CGA, GeneSur, Misa Guaraní, My Life y Mercopar (`/backups`). |
| **Lunes 26 Octubre 2026** | **Telemetría & Cierre Satélites Activos** | Comercial (Rodney) | 🟡 Agendado | - Auditar `/analytics` y `/portal/[slug]` para **Cabaña del Árbol**, **Alquimia Café** y **Bubble Puff's Paraguay**.<br>- Analizar apertura de propuestas interactivas y clics al botón de WhatsApp.<br>- Control de expiración del timer de demo de 7 días para disparar mensajes de cierre de venta. |
| **Martes 27 Octubre 2026** | **Seguimiento Comercial My Life** | Comercial (Rodney / Ana) | 🟡 Agendado | - Retomar contacto con Carolina Sosky sobre renovación anual de Hosting cPanel 15GB (₲650.000).<br>- Proponer migración a Plan Mensual Preventivo Elite (₲250.000/mes) o Plan Pro Anual para centralizar soporte. |
| **Viernes 31 Octubre 2026** | **Pase a Producción REPAR+ (Track B)** | Técnico / Legal | 🟡 En Proceso | - Tras visto bueno de la ONG al staging `repar.impulsosdigitales.com.py`, delegar DNS en Azure y habilitar dominio oficial `repar.org.py`.<br>- Facturación y cobro del saldo pendiente: ₲1.250.000 (Web). |
| **Viernes 15 Noviembre 2026** | **Cierre Blindaje Ciberseguridad REPAR+ (Track A)** | Ciberseguridad | 🟡 En Proceso | - Entrega de informe final de hardening (SPF/DKIM/DMARC en Azure DNS, Bitwarden, MFA).<br>- Facturación y cobro del saldo pendiente: ₲1.750.000 (Ciberseguridad). |

---

## 2. Automatizaciones de Recordatorio Activas

* **Job #576**: Disparo lunes 26 de octubre 09:00 AM (Auditoría de telemetría y conversión de satélites).
* **Job #578**: Disparo sábado 24 de octubre 10:00 AM (Monitoreo técnico de WordPress, plugins y respaldos).
