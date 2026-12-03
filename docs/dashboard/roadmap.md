# Dashboard: Hoja de Ruta (Roadmap) y Puertas G1–G8

El desarrollo en `feat/nt6-integration` sigue un modelo estricto guiado por **puertas de aceptación verificables en hardware real** (`docs/nt6/PLAN-PRESENTACION-DWM-GPU.md` y `docs/nt6/AUDITORIA-PRESENTACION-NVIDIA.md`): ninguna puerta se cierra solo porque compile.

---

## Estado de las Puertas de Aceptación DWM / GPU (Plan Dic 2026)

| Puerta | Objetivo | Estado | Avance | Evidencia / Situación actual |
|---|---|---|---|---|
| **G1** | Inventario de fallos y causa raíz | <StatusBadge status="wip" /> | **75%** | P0 completado; P5 en curso aislando `0x9c0` (`__wglImpCreateDc`) y `ST_VA_UPDATE` `0xc00000e8`. |
| **G2** | Composición mínima DWM en un monitor | <StatusBadge status="stable" label="Cerrada · 1 dic" /> | **100%** | Validada en GT 710 real: staging VRAM→CPU, handover, coordenadas locales, clipping, z-order y 2 apps OpenGL simultáneas (`564` / `545` `Present -> 0x0`). |
| **G3** | Superficies compartidas reales por `HWND` | <StatusBadge status="stable" label="Cerrada · 2 dic" /> | **100%** | `DwmpDxGet/UpdateWindowSharedSurface` con secciones reales por ventana, concurrencia, resize, doble cierre y muerte anormal (`dwmsharetest PASS` en GT 710). |
| **G4** | DWM experimental con fallback A/B | <StatusBadge status="stable" label="Cerrada · 2 dic" /> | **100%** | `OFF` predeterminado, `dwmtest --on`, transiciones `OFF→ON→OFF` y `ON→fallo inducido→OFF` validadas en GT 710 manteniendo Blit directo NVIDIA. |
| **G5** | Cierre de errores residuales del driver NVIDIA | <StatusBadge status="wip" /> | **45%** | `0xc0000008` cerrado (caché primary por dispositivo) y drenaje de fences aplicado; faltan `0x9c0`, `ST_VA_UPDATE` `0xc00000e8` y disposición final de MMU/PGRAPH. |
| **G6** | Validación completa de apps (3D, Chrome, Steam) | <StatusBadge status="alpha" /> | **50%** | Chrome 158 y SteamCMD ya son usables; GPU Caps y NvStereo renderizan en GT 710; faltan 30 s sin fugas, Steam CEF y juegos Direct3D sobre WDDM. |
| **G7** | Composición DWM 100% GPU (sin staging CPU en el compositor) | <StatusBadge status="planned" /> | **15%** | El camino directo del escritorio ya es **100% por GPU sin modo híbrido PRAMIN**; G7 aplica al compositor DWM experimental para retirar su staging CPU (sin flip). |
| **G8** | Flip opcional independiente + VSync + DWM global | <StatusBadge status="planned" /> | **5%** | Cola de presents, fences de scanout, VSync, cursor hardware, rollback de hotplug y activación global reversible. |

---

## Fases de Presentación Directa NVIDIA (Sin DWM)

| Fase | Alcance | Estado | Evidencia |
|---|---|---|---|
| **Fase A** | Sombra GDI (`D3DKMDT_STANDARDALLOCATION_SHADOWSURFACE`) presentada por Blit GPU NVIDIA + recorte alrededor de OpenGL | <StatusBadge status="beta" label="Validada · 2 dic" /> | `SHADOW NVIDIA OK` en GT 710 (`372 Present -> 0x0`, 0 copias PRAMIN), retirada de 555 líneas de experimentos y recorte `DxgkIntWvGetShadowClipRects`. |
| **Fase B** | Selección dinámica del modo real del monitor (`DxgkDdiRecommendMonitorModes`) eliminando 1024×768 fijo | <StatusBadge status="beta" label="Implementada" /> | `e8ea21dff7c`: primaria, sombra y lista de modos coherentes; 1024×768 solo como fallback. |
| **Fase C** | Hotplug (`DxgkCbIndicateChildStatus`, `CddHotplugThread`, `PDEVOBJ_bSwitchMode`), rollback y asignadores de rangos libres | <StatusBadge status="wip" /> | Baseline estable validado en GT 710 (`20bd643a671`); pendiente prueba física VGA↔HDMI, rollback de `CommitVidPn` y reemplazo de asignadores lineales. |

---

## Versiones y Metas del Proyecto

### Versión `1.0.0-alpha` — Dual Kernel NT 6.0, Chrome 158, Audio Real y Primer 3D en GT 710
<StatusBadge status="stable" label="Completada · 100%" />

- [x] Dual Kernel NT 5.2 / NT 6.0.6002 SP2 y ACPI SMP de 4 hilos confirmado en hardware físico H81.
- [x] Audio limpio Realtek ALC662 (`RTKVHDA.sys` + WaveRT + 6 fixes DMA) y WASAPI sin cortes en YouTube.
- [x] Google Chrome 158 oficial con sandbox completo, 60 Hz, multipestaña SMP y descargas/diálogos Vista+.
- [x] SteamCMD descargando depots reales (67.8 MB) y Steam x32 levantando transporte WebUI/WebSocket.
- [x] **Presentación del escritorio 100% por GPU (fin del modo híbrido CPU/PRAMIN):** Blit hardware `SHADOWSURFACE` validado en GT 710 sin copias PRAMIN.
- [x] **Programas 3D abriendo y presentando por OpenGL hardware** (`grctx=0x40020004`, `nvoglv32.dll`, GPU Caps Viewer y NvStereoUtilityOGL).
- [x] Puertas DWM G2, G3 y G4 cerradas en GT 710 + identidad **ReactOS Gaming 1.0.0**, tema **Caelum** y animación RLE4.

---

### Versión `1.0.0-beta` — Estabilización P5/G5, Escena DWM, Hotplug Físico y Steam GUI
<StatusBadge status="wip" label="En Progreso · 55%" />

- [ ] Validar visualmente la escena persistente DWM con arbitraje de scanout (`dwm-scene4.iso`, HEAD `b1b3bc02e2f`).
- [ ] Cerrar crash de teardown `nvoglv32+0xa0820c` (`0x9c0`) y `DxgkDdiRender -> 0xc00000e8` (`ST_VA_UPDATE`) para superar G5.
- [ ] Validar hotplug físico VGA↔HDMI con rollback de `CommitVidPn` y añadir cursor por hardware sobre ventanas OpenGL.
- [ ] Extraer minidump y resolver el CHECK de Chromium 126 en `steamwebhelper.exe` (`libcef.dll+0x4C36732`) para Steam x32 GUI completo.
- [ ] Confirmar `rtlh86.sys` (NDIS 6 Realtek) en placa real y cerrar apagado/reinicio ACPI limpio (`PoStartNextPowerIrp`).

---

### Versión `1.1.0` — Composición 100% GPU (G7/G8), Direct3D en WDDM y Vulkan
<StatusBadge status="planned" label="Planeado · 15%" />

- [ ] Eliminar la copia CPU por frame en el compositor DWM (Puerta G7) y habilitar Flip + VSync opcional (Puerta G8).
- [ ] Completar los 25 exports `D3DKMT*` pendientes para D3D11 (monitored fences, keyed mutexes, shared resources) e integrar `nvd3dum.dll`.
- [ ] Validar Halo CE y juegos DirectX 9/10/11 directamente sobre WDDM 365.19 + aceleración GPU ANGLE en Chrome.
- [ ] Evolucionar `dll/vulkan/wddm_icd/` hacia soporte funcional de Vulkan/DXVK y desarrollar driver genérico open-source `hdaudio.sys`.

---

### Versión `1.2.0` — Arquitectura x86-64, USB 3.0 (xHCI) y Seguridad Moderna
<StatusBadge status="planned" label="Planeado · 5%" />

- [ ] Compilación y estabilización nativa `x86-64` para juegos y drivers modernos de 64 bits.
- [ ] Controlador USB 3.0 (`xHCI`) e interrupciones PCI `MSI` / `MSI-X`.
- [ ] Pila IPv6 nativa en `tcpip.sys` y ASLR completo.
