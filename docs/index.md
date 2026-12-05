# ReactOS Gaming 1.0.0 — Portal Oficial de Documentación

<div class="hero-section">

**ReactOS Gaming 1.0.0** (`NT 6.0.6002 SP2` · rama `feat/nt6-integration`)

Sistema operativo open-source orientado a juegos, hardware físico real y aplicaciones modernas sobre **Dual Kernel NT 5.2 / NT 6.x**, **ACPI SMP multinúcleo**, **driver WDDM propietario NVIDIA 365.19**, **compositor DWM**, **audio HD limpio**, **NDIS 6.0**, **Google Chrome 158** y **Steam**.

<div class="hero-badges">
  <StatusBadge status="stable" label="ReactOS Gaming 1.0.0" />
  <StatusBadge status="beta" label="Steam 2026 GUI (GT 710 · 25–60 FPS)" />
  <StatusBadge status="beta" label="WDDM Resolución en Vivo 100% + Cursor HW" />
  <StatusBadge status="usable" label="Btrfs SSE4.2 + Setup Multi-Partición" />
  <StatusBadge status="usable" label="Chrome 158 Sandbox + Descargas" />
  <StatusBadge status="usable" label="Audio ALC662 Limpio (PC Real)" />
</div>

</div>

<div class="callout good">

**Hitos confirmados en hardware real (NVIDIA GeForce GT 710 · 1–5 dic 2026):**
- **Cliente Steam 2026 GUI funcionando de extremo a extremo:** inicio de sesión, chat de amigos, tienda/portada, noticias y biblioteca completa operativos en hardware real a **25–60 FPS** sin parches en el cliente (`afd.sys` >8 KB, `WSPDisconnectEx`, `uxtheme` Dark Mode, `VadDevicePhysicalMemory` y fallback GDI de swapchain en WineD3D).
- **WDDM NVIDIA 365.19 pulido para uso diario:** escritorio **100% por GPU** (`SHADOWSURFACE` Blit, 0 copias PRAMIN), **cambio de resolución dinámico en vivo cerrado al 100%**, **cursor por hardware WDDM** sobre ventanas 3D, reciclaje/coalescing de VRAM/apertura y empaquetado automático en `reactos.cab`.
- **Btrfs e Instalador pensados para usuarios no expertos:** el instalador GUI ahora permite formatear múltiples particiones con distintos sistemas de archivos (ej. `C:` FAT32 + `D:` Btrfs para juegos >4 GiB), `btrfs.sys` arranca de serie (`BOOT_START`) con **CRC32C SSE4.2 por hardware**, reporta `"NTFS"` a juegos/apps Win32 y elimina el `BugCheck 0xCA`.
- **Estabilidad diaria:** **794 commits** (`HEAD ec4dc1cf25d`), hot-plug USB 2.0 sin bloqueos, apagado ACPI PnP *bottom-up* sin assert `RTKVHDA`/`HDAudBus`, **audio limpio ALC662** y **Google Chrome 158** completo.

</div>

---

## Estado Global y Progreso por Subsistema

<ProgressBars />

<ChartBars title="Progreso Estimado por Subsistema (5 dic 2026)" />

---

## Hitos Más Recientes (Línea de Tiempo)

Vista rápida de los avances principales de los últimos días. Puedes explorar los **21 hitos completos desde septiembre hasta diciembre de 2026** con filtros por categoría, búsqueda y commits en la [Línea de Tiempo completa](/dashboard/linea-tiempo).

<TimelineView :compact="true" :limit="6" />

---

## ¿En qué módulos estamos trabajando actualmente?

| Área / Módulo | Rutas clave | Estado | Avance | Foco actual (5 dic 2026) |
|---|---|---|---|---|
| **Steam 2026 & Juegos >4 GiB** | `drivers/network/afd/`, `dll/win32/uxtheme/`, `drivers/filesystems/btrfs/` | <StatusBadge status="beta" /> | **85%** | Cliente Steam GUI operativo (25–60 FPS); validación activa de descargas grandes y lanzamiento de juegos comerciales en partición `D:` Btrfs. |
| **WDDM NVIDIA (P5 / Hotplug)** | `drivers/wddm/dxgkrnl/`, `win32ss/gdi/eng/cdddisp.c` | <StatusBadge status="beta" /> | **80%** | Cambio de resolución en vivo y cursor HW cerrados; pendiente teardown `0x9c0`, `ST_VA_UPDATE` `0xc00000e8` y prueba física VGA↔HDMI. |
| **Btrfs & Setup Multi-Partición** | `drivers/filesystems/btrfs/`, `base/setup/reactos/drivepage.c` | <StatusBadge status="usable" /> | **84%** | `BOOT_START`, CRC32C SSE4.2, reporte NTFS y formateo GUI `C:` FAT32 + `D:` Btrfs listos; optimización de escritura pesada de juegos en curso. |
| **DWM Escena NT 6.1** | `win32ss/dwm/milcore/`, `drivers/wddm/dxgkrnl/dxgcompositor.c` | <StatusBadge status="experimental" /> | **58%** | Validación visual en GT 710 de escena NT 6.1 reducida con separación timer/handover y arbitraje de scanout. |
| **Núcleo SMP, USB & Energía** | `ntoskrnl/po/`, `ntoskrnl/mm/`, `ntoskrnl/fsrtl/`, `drivers/usb/` | <StatusBadge status="beta" /> | **88%** | Apagado PnP *bottom-up*, guarda BugCheck `0xCA` y hot-plug USB 2.0 cerrados; siguiente paso: PCI MSI/MSI-X y clases `Mm`. |
| **DXGI / D3D11 / WineD3D** | `dll/directx/wine/`, `win32ss/gdi/ntgdi/d3dkmt.c` | <StatusBadge status="beta" /> | **58%** | SwapChain2/3, fallback GDI y versión WDDM `31.0.x.x` listos; completar 25 exports `D3DKMT*` de D3D11 e integrar `nvd3dum.dll`. |

---

## Últimos Commits en `feat/nt6-integration`

| Commit | Fecha | Descripción |
|---|---|---|
| `ec4dc1cf25d` | 5 dic 2026 | `[BTRFS][SETUP] Boot-start btrfs.sys by default and fix multi-partition formatting in GUI setup` |
| `8b6c0762ea3` | 5 dic 2026 | `[BTRFS] Enable NTFS filesystem-name reporting for regular Win32 apps on ReactOS` |
| `95517967475` | 5 dic 2026 | `[NTOS:FSRTL][BTRFS] Fix BugCheck 0xCA on non-PDO volume mount and enable SSE4.2 CRC32C` |
| `2815f859d76` | 5 dic 2026 | `[DXGKRNL][WIN32SS] Close WDDM resolution change concurrency, rollback, and ownership blockers` |
| `3392c5830d6` | 5 dic 2026 | `[NTOS:MM] Allow MmDeleteProcessAddressSpace safety net inside critical regions` |
| `9ceb7185f80` | 5 dic 2026 | `[WIN32SS][WINED3D] Remove hot-path serial spam and diagnose GDI present selection` |
| `91133a20e56` | 5 dic 2026 | `[NTOS:PO] Traverse PnP device tree bottom-up when powering down` |
| `96f4a89db9e` | 5 dic 2026 | `[NTOS:MM][MSAFD] Handle VadDevicePhysicalMemory queries/faults and implement WSPDisconnectEx` |
| `defdd9a9626` | 5 dic 2026 | `[AFD][UXTHEME][WINED3D] Fix large stream sends, Win10 dark-mode ordinals, and swapchain GDI fallback` |
| `ad1bfb68964` | 5 dic 2026 | `[NT6] dxgkrnl: respaldar apertura y Lock con paginas MDL y permitir re-signal en sync WDDM` |
| `10e098bc4b5` | 5 dic 2026 | `[NT6] WineD3D: reportar version de driver WDDM moderna (31.0.x.x) en NT 6+ para evitar blocklist GPU` |
| `8dfa52a7dcf` | 4 dic 2026 | `[NT6] dxgkrnl: reciclar rangos de VRAM/apertura con coalescing y ampliar tablas de allocations` |
| `eaffc34d91c` | 4 dic 2026 | `[NT6] USB/PnP/Explorer: corregir deadlock en hot-plug USB, STALL EHCI y broadcast sincrono` |

---

## Navegación Rápida

| Sección | Qué encontrarás | Enlace |
|---|---|---|
| **Línea de Tiempo e Hitos** | Evolución interactiva de los 794 commits y 21 grandes hitos con filtros y evidencia | [Abrir Línea de Tiempo](/dashboard/linea-tiempo) |
| **Estado de Sistemas y Módulos** | Desglose profundo de los 14 subsistemas: estado, %, qué funciona y trabajo activo | [Abrir Dashboard](/dashboard/estado-sistemas) |
| **Mapa Interactivo del Sistema** | 26 módulos organizados en 5 capas arquitectónicas con donut de estado en vivo | [Abrir Mapa](/mapa-sistema) |
| **Sistemas de Archivos y Btrfs** | Configuración multi-partición `C:` FAT32 + `D:` Btrfs, SSE4.2, reporte NTFS y tuning gaming | [Ver Sistemas de Archivos](/drivers/sistemas-archivos) |
| **Chrome 158, Steam 2026 y VLC** | Arquitectura de soporte para navegador moderno, Steam 2026 GUI, SteamCMD y multimedia | [Ver Aplicaciones](/usermode/chrome-steam) |
| **Hardware Real Validado** | Placa BIOSTAR H81MHV3, i3-4170 SMP 4 hilos, GT 710 WDDM, ALC662 y RTL8136/8168 | [Ver Hardware](/dashboard/hardware) |
| **Compilar de Inicio a Fin** | Guía completa desde cero: RosBE, CMake/Ninja, flags NT6/WDDM/DWM, QEMU y USB real | [Abrir Guía de Compilación](/dev/construir-inicio-a-fin) |
| **Hoja de Ruta y Puertas G1–G8** | Progreso real de las puertas de aceptación y versiones `1.0.0-beta`, `1.1.0` y `1.2.0` | [Ver Roadmap](/dashboard/roadmap) |

---

> **Nota legal de contribución:** Si has tenido acceso a código fuente propietario de Microsoft Windows (incluido el Windows Research Kernel o filtraciones), no podemos aceptar contribuciones de código por motivos de derechos de autor. Consulta `CONTRIBUTING.md` antes de enviar Pull Requests.
