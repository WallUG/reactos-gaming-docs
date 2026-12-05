# Dashboard: Estado de Sistemas y Módulos

Esta página presenta el estado verificado al **5 de diciembre de 2026** (`feat/nt6-integration`, HEAD `ec4dc1cf25d`, **794 commits**) de los **14 subsistemas principales** de ReactOS Gaming 1.0.0.

<ProgressBars />

<ChartBars title="Comparativa de Progreso por Subsistema" />

---

## Escala de Estados Utilizada

Para reflejar con honestidad técnica qué está listo y qué sigue en construcción, toda la documentación usa una taxonomía uniforme:

| Estado | Significado técnico |
|---|---|
| <StatusBadge status="stable" /> | Comportamiento verificado consistentemente en pruebas automatizadas y/o hardware real, sin bloqueos activos. |
| <StatusBadge status="usable" /> | Funcional de extremo a extremo para uso real o pruebas completas (pueden quedar optimizaciones o casos borde). |
| <StatusBadge status="beta" /> | Ruta principal operativa y validada en hardware físico, con cierre activo de bugs residuales o pulido. |
| <StatusBadge status="alpha" /> | Hitos clave demostrados en ejecución real, pero con componentes secundarios bloqueados o cobertura parcial. |
| <StatusBadge status="experimental" /> | Implementación real opt-in (`OFF` por defecto) con fallback seguro mientras supera puertas de aceptación. |
| <StatusBadge status="wip" /> | En desarrollo activo durante el ciclo actual. |
| <StatusBadge status="planned" /> | Planificado para una versión futura del roadmap. |

---

## Resumen Ejecutivo del Repositorio

| Métrica | Valor verificado | Contexto |
|---|---|---|
| **Versión del sistema** | **ReactOS Gaming 1.0.0** | `NT 6.0.6002 SP2` (`DLL_EXPORT_VERSION=0x600`, Dual NT 5.2 / 6.x) |
| **Commits en rama** | **794 commits** | 20 oct – 5 dic 2026 (`158` oct, `557` nov, `79` dic 1–5) |
| **Volumen de cambios** | **1,490 archivos** | `+123,389` inserciones / `-8,774` eliminaciones frente a `main` |
| **Avance promedio global** | **79%** | Promedio ponderado honesto de los 14 subsistemas activos |
| **Regresión WDDM `dxgkrnl`** | **271 / 271 (100%)** | 12 suites base sin fallos; SMP 4 smoke PASS (23.0 s); `KsecBCrypt` 104/104; `IOCP` 74/74 |
| **Puertas DWM cerradas** | **G2, G3 y G4** | Validado en NVIDIA GT 710 física; Steam 2026 GUI y resolución en vivo 100% cerrados |

---

## Explorador Detallado por Subsistema y Módulos Activos

Filtra por estado o busca cualquier módulo, archivo o componente para ver **qué funciona hoy**, **cambios recientes** y **en qué estamos trabajando ahora mismo**:

<ActiveModules />
