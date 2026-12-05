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
| **G6** | Validación completa de apps (3D, Chrome, Steam) | <StatusBadge status="beta" /> | **78%** | Chrome 158, SteamCMD y **Steam 2026 GUI** (login, chat, tienda, noticias y biblioteca a 25–60 FPS) funcionan en GT 710 real; GPU Caps y NvStereo renderizan; faltan pruebas de juegos comerciales en Btrfs y 30 s sin fugas. |
| **G7** | Composición DWM 100% GPU (sin staging CPU en el compositor) | <StatusBadge status="planned" /> | **15%** | El camino directo del escritorio ya es **100% por GPU sin modo híbrido PRAMIN**; G7 aplica al compositor DWM experimental para retirar su staging CPU (sin flip). |
| **G8** | Flip opcional independiente + VSync + DWM global | <StatusBadge status="planned" /> | **15%** | Cursor por hardware y rollback de cambio de resolución ya cerrados; pendientes cola de presents, fences de scanout, VSync y activación global reversible. |

---

## Fases de Presentación Directa NVIDIA (Sin DWM)

| Fase | Alcance | Estado | Evidencia |
|---|---|---|---|
| **Fase A** | Sombra GDI (`D3DKMDT_STANDARDALLOCATION_SHADOWSURFACE`) presentada por Blit GPU NVIDIA + recorte alrededor de OpenGL | <StatusBadge status="beta" label="Validada · 2 dic" /> | `SHADOW NVIDIA OK` en GT 710 (`372 Present -> 0x0`, 0 copias PRAMIN), retirada de 555 líneas de experimentos y recorte `DxgkIntWvGetShadowClipRects`. |
| **Fase B** | Selección dinámica del modo real del monitor (`DxgkDdiRecommendMonitorModes`) eliminando 1024×768 fijo | <StatusBadge status="beta" label="Implementada" /> | `e8ea21dff7c`: primaria, sombra y lista de modos coherentes; 1024×768 solo como fallback. |
| **Fase C** | Cambio de resolución en vivo, cursor hardware, rollback `LastGood`, reciclaje VRAM y hotplug VGA↔HDMI | <StatusBadge status="beta" label="Resolución 100% · 5 dic" /> | Cambio de resolución en vivo cerrado al 100% en GT 710 (`2815f859d76`), cursor hardware (`180e971338b`) y reciclaje/coalescing de VRAM (`8dfa52a7dcf`) listos; pendiente prueba física de reconexión VGA↔HDMI en caliente. |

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

### Versión `1.0.0-beta` — Steam 2026 GUI, Cambio de Resolución 100%, Btrfs para Usuarios y Estabilización P5/G5
<StatusBadge status="wip" label="En Progreso · 82%" />

- [x] Cliente **Steam 2026 GUI** completo en hardware real GT 710 (login, chat, tienda, noticias y biblioteca a 25–60 FPS).
- [x] **Cambio de resolución dinámico en vivo cerrado al 100%** + cursor por hardware WDDM + reciclaje de rangos VRAM/apertura + empaquetado de drivers NVIDIA en `reactos.cab`.
- [x] **Btrfs listo para usuarios finales** (`BOOT_START`, SSE4.2 CRC32C, reporte `"NTFS"` a apps Win32, fin del `BugCheck 0xCA`) + **instalador GUI multi-partición** (`C:` FAT32 + `D:` Btrfs).
- [x] **Apagado PnP *bottom-up*** (`ntoskrnl/po/power.c`, sin assert `RTKVHDA`/`HDAudBus`) y **hot-plug USB 2.0** sin deadlocks ni asserts.
- [ ] Validar juegos comerciales de Steam (>4 GiB en partición `D:` Btrfs) sobre GT 710 WDDM y cerrar teardown `0x9c0` / `ST_VA_UPDATE` `0xc00000e8` (P5/G5).
- [ ] Validar visualmente la escena DWM NT 6.1 reducida (`ad5f6489e46`) y la reconexión física VGA↔HDMI en caliente.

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
