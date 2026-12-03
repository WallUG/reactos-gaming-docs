# OpenGL ICD (`nvoglv32.dll`) y Mesa LLVMpipe

<StatusBadge status="beta" label="NVIDIA ICD · Beta" /> <StatusBadge status="usable" label="Mesa Fallback · Usable" />

<div class="callout good">

**Hito confirmado en hardware real (1 dic 2026):** los **programas 3D ya abren, renderizan y presentan directamente a través de OpenGL hardware** usando el ICD propietario `nvoglv32.dll` sobre la NVIDIA GeForce GT 710 (`GPU Caps Viewer / Tessellation`, `NvStereoUtilityOGL`), conviviendo en pantalla con el escritorio presentado 100% por GPU.

</div>

ReactOS Gaming 1.0.0 soporta **dos rutas complementarias** para OpenGL: aceleración 3D por hardware mediante el ICD propietario de NVIDIA sobre WDDM y un respaldo selectivo por software con Mesa LLVMpipe cuando no hay GPU acelerada.

---

## OpenGL Hardware ICD (`nvoglv32.dll` sobre NVIDIA GT 710)

El ICD oficial del paquete NVIDIA 365.19 (`nvoglv32.dll`, md5 `9ac108f9ca9e3070bcd7e698122d3b6f`) viaja empaquetado en la ISO NVIDIA Release (`33871e80ae6`, 29 nov 2026) y se descubre dinámicamente a través de `KMTQAITYPE_UMOPENGLINFO`.

| Componente / Operación | Estado | Detalle verificado en GT 710 |
|---|---|---|
| **Carga de `nvoglv32.dll`** | <StatusBadge status="stable" /> | Resuelve 61 de 77 funciones `D3DKMT*` desde `gdi32.dll` (las 25 faltantes son sincronización/recursos compartidos D3D11). |
| **`D3DKMTCreateDevice` / `Allocation` / `Context`** | <StatusBadge status="usable" /> | Context Save Area promovido tras `OpenAllocation` (`grctx=0x40020004` y `0x40640004`). |
| **`D3DKMTRender` (`Patch` + `SubmitCommand`)** | <StatusBadge status="beta" /> | Renders consecutivos complejos (`alloc=26 patch=62 dma=132`) exitosos. Quedan 4 fallos `0xc00000e8` en `ST_VA_UPDATE` en estudio (P5). |
| **`D3DKMTPresent` (Blit directo y vía DWM)** | <StatusBadge status="beta" /> | **1,265** (P0), **442** (P1), **564** y **545** (G2) `Present -> 0x0` con coordenadas cliente (`Wnd->rcClient`), clipping, resize y pantalla completa. |
| **Aplicaciones verificadas** | <StatusBadge status="beta" /> | **GPU Caps Viewer / Tessellation** (triángulo 3D + matrices reales) y **NvStereoUtilityOGL** renderizando simultáneamente en GT 710. |
| **Cierre / Teardown de contexto** | <StatusBadge status="alpha" /> | `GPU_Caps_Viewer` mantiene un crash `nvoglv32+0xa0820c` (lectura `0x9c0` en hilo trabajador `MAKE_CURRENT_ASYNC`); en diagnóstico activo con sondas `__wglImpCreateDc` (`NVOpenGLPbuffer`, commit `aab6d3f3e9b`). |

---

## Mesa 3D LLVMpipe (Respaldo Selectivo por Software)

A diferencia de versiones anteriores, ReactOS Gaming soporta compilar e integrar `mesa_llvmpipe.dll` como respaldo opcional (`-DNT6_MESA_DIR`) **sin sobrescribir `opengl32.dll` ni interferir con ICDs hardware**:

- `dll/opengl/opengl32/icdload.c` prioriza siempre el ICD hardware WDDM (`nvoglv32.dll` cuando existe adaptador NVIDIA).
- Si no hay ICD hardware, ofrece respaldo Mesa LLVMpipe, **excepto** para procesos Chromium (`chrome.exe`, `msedge.exe`, `brave.exe`), donde se excluye automáticamente (`4f52a87935d`, 27 nov) porque el software rasterizer de Chromium rinde **5× mejor** (17.5 FPS vs 3.3 FPS bajo LLVMpipe).
- Se reemplazó el molesto `MessageBoxW` modal *"ReactOS DirectX Needs at least OpenGL 2.0"* en `wined3d` por un único mensaje `WARN` en log serie.
