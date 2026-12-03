# Arquitectura GPU: XDDM vs WDDM y Miniport NVIDIA 365.19

<StatusBadge status="beta" /> **Avance estimado: 72%** · **Escritorio 100% presentado por GPU (fin del modo híbrido CPU/PRAMIN)** + **programas 3D abriendo y presentando por OpenGL hardware** en **NVIDIA GeForce GT 710** física

<div class="callout good">

**Doble hito alcanzado (1–2 dic 2026):**
1. **Presentación del escritorio totalmente por GPU (ya no híbrida):** se eliminó la copia CPU/PRAMIN del camino activo; el escritorio completo se presenta a través del motor Blit de `nvlddmkm.sys` (`SHADOWSURFACE` → primaria VRAM) con 0 retornos a PRAMIN.
2. **Programas 3D abriendo y presentando por OpenGL hardware:** las aplicaciones 3D ya ejecutan sobre el ICD propietario `nvoglv32.dll` y presentan directamente en la GT 710 física con recorte GDI/OpenGL, movimiento, redimensionado y pantalla completa.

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
5. **Regresión automatizada WDDM:** **271 / 271 pruebas pasando (0 fallos)** en las 12 suites de `dxgkrnl_apitest`.

---

## Pendientes Activos en WDDM (P5 / Fase C)

- **Errores residuales NVIDIA (P5):** 4 `DxgkDdiRender -> 0xc00000e8` en `ST_VA_UPDATE` (`specialRenderCommand.type=3`), trazas MMU/PGRAPH restantes y el crash de cierre `0x9c0` en `nvoglv32+0xa0820c`.
- **Hotplug físico completo:** ejecutar prueba física VGA ↔ HDMI ↔ VGA y añadir rollback transaccional si `CommitVidPn` falla.
- **Asignadores y cursor:** reemplazar asignadores lineales de VRAM/apertura por gestión de rangos libres, implementar cursor por hardware (para que sea visible sobre áreas OpenGL) y añadir sincronización VSync / watchdog periódico de TDR.
