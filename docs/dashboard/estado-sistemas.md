# Dashboard: Estado de Sistemas y Módulos

Esta página presenta el estado verificado al **3 de diciembre de 2026** (`feat/nt6-integration`, HEAD `b1b3bc02e2f`, **1,103 commits**) de los **13 subsistemas principales** de ReactOS Gaming 1.0.0.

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
| **Commits en rama** | **1,103 commits** | 20 oct – 3 dic 2026 (`159` oct, `889` nov, `55` dic 1–3) |
| **Volumen de cambios** | **1,497 archivos** | `+160,523` inserciones / `-7,758` eliminaciones frente a `main` |
| **Avance promedio global** | **74%** | Promedio ponderado honesto de los 13 subsistemas activos |
| **Regresión WDDM `dxgkrnl`** | **271 / 271 (100%)** | 12 suites base sin fallos; `KsecBCrypt` 104/104; `IOCP` 74/74 |
| **Puertas DWM cerradas** | **G2, G3 y G4** | Validado en NVIDIA GT 710 física; escena persistente en pruebas |

---

## Explorador Detallado por Subsistema y Módulos Activos

Filtra por estado o busca cualquier módulo, archivo o componente para ver **qué funciona hoy**, **cambios recientes** y **en qué estamos trabajando ahora mismo**:

<ActiveModules />
