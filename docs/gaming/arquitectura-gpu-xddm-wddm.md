# Arquitectura GPU: XDDM vs WDDM y Miniport NVIDIA 365.19

<StatusBadge status="beta" /> **Avance estimado: 80%** · **Escritorio 100% por GPU**, **cambio de resolución en vivo cerrado al 100%**, **cursor por hardware WDDM** y **OpenGL 3D real** en **NVIDIA GeForce GT 710** física

<div class="callout good">

**Hitos validados en hardware real (1–5 dic 2026):**
1. **Presentación del escritorio totalmente por GPU (fin del modo híbrido):** el escritorio completo se presenta a través del motor Blit de `nvlddmkm.sys` (`SHADOWSURFACE` → primaria VRAM) con 0 copias CPU/PRAMIN.
2. **Cambio de resolución dinámico en vivo cerrado al 100% (`2815f859d76`):** enumeración de modos reales del monitor, orden global de locks sin deadlock, drenaje de fences al destruir primaria, rollback real `LastGood`, cursor seguro a `>DISPATCH_LEVEL` y ciclo de vida por PDEV en `cdddisp.c`.
3. **Cursor por hardware WDDM + Recorte `pSrcSubRects` + Reciclaje VRAM (`180e971338b`, `6d956e892de`, `8dfa52a7dcf`):** cursor visible sobre ventanas 3D, reciclaje/coalescing de rangos VRAM/apertura, apertura/Lock respaldados por MDL e instalación automática de drivers NVIDIA vía `reactos.cab`.

</div>

Esta página documenta la pila **WDDM 1.3** implementada en ReactOS Gaming 1.0.0 (`drivers/wddm/dxgkrnl/`) y cómo ejecuta el controlador propietario de Windows **NVIDIA 365.19 (`nvlddmkm.sys` + `nvoglv32.dll`)** en hardware real.

---

## Transición de XDDM a WDDM

| Aspecto | XDDM (NT 5.x clásico) | WDDM 1.3 en ReactOS Gaming (NT 6.x) |
|---|---|---|
| **Modelo** | Monolítico en modo kernel (`vgaddi`, `nv4_mini.sys`). | Separación `dxgkrnl.sys` (gestor central) + miniport KMD (`nvlddmkm.sys`) + ICD/UMD en modo usuario (`nvoglv32.dll`). |
| **Memoria de video** | Administrada íntegramente por el driver. | Allocations WDDM (`VRAM`, `Apertura` con `MmWriteCombined` para `SYS_NCOH`, `SHADOWSURFACE`, `STAGINGSURFACE`). |
| **Presentación GDI** | Escritura directa a framebuffer VGA/VBE o copia PRAMIN. | **Blit por GPU NVIDIA** desde `D3DKMDT_STANDARDALLOCATION_SHADOWSURFACE` hacia la primaria compartida, con recorte alrededor de áreas OpenGL. |
| **Presentación 3D** | Blit XDDM o software. | `D3DKMTPresent` → `DxgkDdiPresent` / `Patch` / `SubmitCommand` con `SOURCE_INDEX=1`, `DESTINATION_INDEX=2` y referencias `CNvLAllocReference` por dispositivo. |
| **Modos y Hotplug** | Lista fija o VBE. | Consulta dinámica `DxgkDdiRecommendMonitorModes` + `CddHotplugThread` y recreación de PDEV en sesión válida. |

---

## Arquitectura Actual de la Pila de Video (Dic 2026)

```
Aplicación OpenGL (GPU Caps Viewer / NvStereo)       Escritorio GDI (explorer / win32k)
                    │                                              │
        opengl32.dll → nvoglv32.dll (ICD)                 cdddisp.c (GDI sobre sombra lineal)
                    │                                              │
        D3DKMT* (gdi32_vista / d3dkmt.c)               D3DKMDT_STANDARDALLOCATION_SHADOWSURFACE
                    │                                              │
                    └───────────────► dxgkrnl.sys ◄────────────────┘
                        (dxgwddm.c · dxgwvidpn.c · dxgsched.c · dxgcompositor.c)
                                           │
                      DxgkDdi* (WDK 8.1) / 31 Callbacks DxgkCb*
                                           │
                           nvlddmkm.sys (NVIDIA 365.19 KMD)
                                           │
                      Hardware GPU NVIDIA GeForce GT 710 (GK208)
```

---

## Hitos Clave Validados en GT 710 Física

1. **Superación definitiva del antiguo Paso 15 (`ROBUST_CHANNEL_GR_FAULT_DURING_CTXSW` — 1 dic 2026, `5221e0f767a`):**
   - La causa raíz en WDDM 1.3 era el orden de ejecución: NVIDIA asocia el canal del *Context Save Area* durante `DxgkDdiOpenAllocation` y ejecuta `onContextSaveAreaPromotion()` al finalizar `DXGK_OPERATION_FILL`.
   - Reordenar `FillVram` *después* de `OpenAllocation` enlazó inmediatamente el contexto GR del canal 3D (`grctx=0x40020004` / `0x40640004`), eliminando los fallos MMU en VA 0 y habilitando renders consecutivos (`patch=0x0 submit=0x0`).
2. **Presentación 3D OpenGL real (`b5ff0d10d16`, `af589eaa999`, `85353f8d156`):**
   - `SOURCE_INDEX=1` y `DESTINATION_INDEX=2` según WDK, preservación de los 508 bytes privados `NVL_PRIV_ALLOCATIONINFO` del primary, caché de referencias primary por dispositivo y conversión de rectángulos cliente a pantalla usando `Wnd->rcClient`.
   - Validado en GT 710 con **1,265** y **442 `D3DKMTPresent -> 0x0`** en GPU Caps Viewer y NvStereoUtilityOGL (movimiento, redimensionado y pantalla completa).
3. **Escritorio GDI presentado por GPU NVIDIA (`7c6d0bf6081`, `8da579accd8`, `587b7ad0bd5` — 2 dic 2026):**
   - Se sustituyó el costoso volcado CPU/PRAMIN (que subía a `HIGH_LEVEL` cada 30 ms) por una `SHADOWSURFACE` estándar de NVIDIA presentada mediante `DxgkDdiPresent(Flags.Blt)`.
   - **Validado en GT 710:** `SHADOW NVIDIA OK`, 372 `Present -> 0x0`, **0 llamadas PRAMIN**, 0 timeouts y 0 crashes.
   - Retiradas 555 líneas de experimentos de arranque y espera fija de 200 ms; añadido recorte `DxgkIntWvGetShadowClipRects` para que GDI actualice el escritorio sin pisar ventanas OpenGL.
4. **Modos Dinámicos y Baseline de Hotplug (`e8ea21dff7c`, `cbed1aab8b8`, `20bd643a671` — 2 dic 2026):**
   - `DxgkIntWvChooseInitialMode` consulta `DxgkDdiRecommendMonitorModes` (dejando 1024×768 solo como fallback).
   - `CddHotplugThread` adjunta la sesión del proceso dueño de la superficie (`KeAttachProcess`) antes de `PDEVOBJ_bSwitchMode`, `LDEVOBJ_bUnloadImage` acepta LDEVs internos de CDD y la generación 1 establece el baseline sin recrear el PDEV inicial (validado en GT 710: `20261202_184902`).
5. **Cambio de Resolución en Vivo 100% Cerrado, Cursor Hardware y Reciclaje de VRAM (`180e971338b`, `6d956e892de`, `95076562225`, `8dfa52a7dcf`, `ad1bfb68964`, `2815f859d76` — 3–5 dic 2026):**
   - **Cambio de resolución en vivo confirmado al 100% en GT 710 física:** orden global `g_DxgkrnlMiniportLock -> SubmissionMutex` (sin deadlock AB/BA), seguridad del cursor por encima de `DISPATCH_LEVEL` + pre-inicialización en `PASSIVE_LEVEL`, drenaje de fences en `WvDestroyPrimary` bajo `MiniportLock`, rollback real al último modo bueno (`LastGood`), propagación de `NTSTATUS` en `WvFillPrimary`, preservación de ownership en fallo y ciclo de vida por PDEV en `cdddisp.c`.
   - **Cursor por hardware WDDM y recorte:** `DxgkDdiSetPointerShape` / `DxgkDdiSetPointerPosition` visible encima de apps 3D, recorte exacto `pSrcSubRects` e invalidación limpia al ocultar/minimizar/cerrar ventanas 3D.
   - **Gestión de memoria GPU y empaquetado:** asignadores de rangos VRAM/apertura con reciclaje y coalescing + respaldo MDL en apertura/Lock, y empaquetado directo de `nvlddmkm.sys` + `nvoglv32.dll` en `reactos.cab` (`0b680d992b7`) para instalación automática en disco.
6. **Regresión automatizada WDDM:** **271 / 271 pruebas pasando (0 fallos)** en las 12 suites de `dxgkrnl_apitest` + SMP 4 `smoke.py` PASS (23.0 s).

---

## Pendientes Activos en WDDM (P5 / Fase C)

- **Errores residuales NVIDIA (P5):** 4 `DxgkDdiRender -> 0xc00000e8` en `ST_VA_UPDATE` (`specialRenderCommand.type=3`), trazas MMU/PGRAPH restantes y el crash de cierre `0x9c0` en `nvoglv32+0xa0820c`.
- **Hotplug físico completo:** ejecutar prueba física de reconexión en caliente VGA ↔ HDMI ↔ VGA (el rollback transaccional `LastGood` y el ciclo de vida PDEV ya están implementados).
- **Sincronización avanzada (G8):** añadir sincronización VSync, cola de flips y watchdog periódico de TDR.
