# DWM, Compositor de Escritorio y Escena Persistente

<StatusBadge status="experimental" /> **Avance estimado: 58%** · Puertas **G2, G3 y G4 cerradas** en NVIDIA GT 710 física · Escena NT 6.1 reducida con arbitraje de scanout en validación (actualizado al 5 dic 2026)

Esta página documenta la arquitectura, el progreso verificado y las puertas de aceptación del **Desktop Window Manager (DWM)** y el compositor `milcore` en ReactOS Gaming 1.0.0.

---

## Principios de Diseño (Invariantes)

1. **DWM es `OFF` por defecto** hasta superar la Puerta G8. El camino directo validado (`DxgWddmPresentDirect` + `SHADOWSURFACE`) se conserva intacto como fallback y referencia A/B.
2. **Sin stubs ni handles inventados:** cuando DWM está desactivado, `DwmpDxGetWindowSharedSurface` (ordinal 100) y `DwmpDxUpdateWindowSharedSurface` (ordinal 101) devuelven `DWM_E_COMPOSITIONDISABLED` (`0x80263001`) con ABI exacta (`ret 0x20` y `ret 0x18`), sin `RtlRaiseException`.
3. **Separación de responsabilidades:** la composición mínima correcta (G2), las superficies compartidas reales entre procesos (G3), la eliminación de la copia CPU por frame (G7) y el flip opcional con VSync (G8) son etapas independientes.

---

## Módulos Principales

| Módulo | Ruta en repositorio | Función |
|---|---|---|
| **Compositor `milcore`** | `win32ss/dwm/milcore/core/compositor/dwmcompositor.c` | Composición de superficies compartidas por ventana, escena persistente con z-order y clipping `HRGN`. |
| **API `dwmapi.dll`** | `dll/win32/dwmapi/dwmapi_main.c`, `dwmapi.spec` | Consulta de estado real (`IOCTL_DXGKRNL_COMPOSITOR_GET_STATE`), `DwmGetCompositionTimingInfo` (60 Hz) y ordinals 100/101. |
| **Puente Kernel `dxgkrnl`** | `drivers/wddm/dxgkrnl/dxgcompositor.c`, `dxgwddm.c` | Registro del compositor, separación `Registered` vs `Enabled`, handover serializado, staging NVIDIA e `IOCTL_DXGKRNL_COMPOSITOR_PRESENT`. |
| **Pruebas DWM** | `modules/rostests/apitests/dxgkrnl/` (`dwmtest.exe`, `dwmsharetest.exe`) | Validación de handover, superficies compartidas entre procesos, concurrencia, resize, terminación anormal y fallback A/B. |

---

## Puertas Completadas en Hardware Real (GT 710)

### Puerta G2 — Composición mínima en un monitor (<StatusBadge status="stable" label="Cerrada · 1 dic 2026" />)
- Pipeline completo **VRAM → `D3DKMDT_STANDARDALLOCATION_STAGINGSURFACE` → compositor → staging → primary** validado en la GT 710 real.
- Composición en coordenadas locales dentro de la superficie de ventana (evitando solapamiento `memmove`), aplicando el desplazamiento en pantalla únicamente en el Blit final `staging → primary`.
- **Evidencia real:** `564` y `545` `D3DKMTPresent -> 0x0`, cero `0xc000000d`, cero `0xc0000008`, cero fallbacks, dos aplicaciones OpenGL simultáneas (`GPU Caps Viewer` + `NvStereoUtilityOGL`), superposición, z-order, movimiento, redimensionado y pantalla completa (`0,19-1024,740`).

### Puerta G3 — Superficies compartidas reales por `HWND` (<StatusBadge status="stable" label="Cerrada · 2 dic 2026" />)
- Cada ventana recibe una sección real con nombre propio `DxgKrnlWindowSurface_<pid>_<hwnd>`, referencia interna, handles duplicados para el llamador y `UpdateId` de 64 bits.
- `DwmpDxUpdateWindowSharedSurface` recalcula el área cliente, rechaza rectángulos fuera de límites y notifica al compositor exigiendo `ComposedSequence == Sequence`.
- **Evidencia real:** `dwmsharetest.exe` pasó completo en GT 710 validando transferencia de píxeles entre procesos, dos ventanas concurrentes con IDs distintos, redimensionado entre `Get` y `Update`, doble cierre limpio, fallback y liberación automática de la sección tras terminar de forma anormal al proceso hijo.

### Puerta G4 — DWM experimental con fallback A/B (<StatusBadge status="stable" label="Cerrada · 2 dic 2026" />)
- `dxgkrnl` separa `Registered` de `Enabled`: registrar `dwmtest` deja el sistema en `OFF`; `dwmtest --on` activa el modo experimental.
- Teclas interactivas `o` (ON), `f` (OFF) y `x` (inducir fallo sin `ComposedSequence`).
- **Evidencia real:** ciclos `OFF → ON → OFF` y `ON → fallo inducido → OFF` validados en GT 710 conservando el renderizado NVIDIA directo sin pérdida de imagen ni necesidad de reiniciar.

---

## Trabajo Actual: Escena Persistente con Z-Order (2–4 Dic 2026)

Los commits `5f41e4f17b0`, `b18ec816335` y `b1b3bc02e2f` implementaron la **escena persistente experimental con arbitraje de scanout**, y `c40482306b3`, `99eee08ef1a`, `bff43aa64f9` y `ad5f6489e46` (3–4 dic) separaron el timer del handover, correlacionaron transiciones, abrieron superficies por process ID y construyeron una **escena NT 6.1 reducida**:

- `MilCoreCompositorCompose` copia el escritorio GDI real y superpone las secciones OpenGL activas en **z-order**, recortando cada ventana con `HRGN` frente a ventanas superiores y refrescando cada 30 ms únicamente cuando DWM está activo.
- Al cerrar una ventana OpenGL se invalida su rectángulo anterior evitando imágenes congeladas.
- Se separó la escena global (`DxgKrnlSceneSurface` / `SceneControl`) del descriptor de handover de aplicaciones, despachándola mediante **`IOCTL_DXGKRNL_COMPOSITOR_PRESENT`** hacia `DxgkIntWvPresentComposedScene` (bajo `g_WvSceneMutex`) y publicando `ComposedSequence`/`ComposedCount` únicamente ante un `FrameReady` real.
- **Arbitraje de scanout (`b1b3bc02e2f`):** con DWM activo, el worker de sombra GDI cede la pantalla para que la escena compuesta sea la única fuente de scanout y cada `Present` de ventana usa las dimensiones del modo activo de la escena (evitando el fallback por discrepancia de tamaño de staging). Al volver a `OFF` se reactiva de inmediato el camino directo GPU.
- **Estado:** compilado e integrado en las ISOs actuales (DWM sigue `OFF` por defecto con fallback directo GPU); pendiente validación visual prolongada en la GT 710 real.

---

## Próximos Pasos (G5 → G8)

1. **Validación visual de `dwm-scene4.iso`** en GT 710 real con ventanas GDI + OpenGL superpuestas.
2. **Puerta G5 / G6:** cerrar crash de teardown `0x9c0` en GPU Caps, `ST_VA_UPDATE` `0xc00000e8` y validar estabilidad sostenida de apps 3D, Chrome y Steam.
3. **Puerta G7:** eliminar la copia CPU por frame del staging para componer 100% en GPU (sin flip todavía).
4. **Puerta G8:** flip opcional con cola de presents, VSync, fences de scanout y activación global reversible.
