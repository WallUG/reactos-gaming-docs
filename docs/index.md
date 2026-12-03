# ReactOS Gaming 1.0.0 — Portal Oficial de Documentación

<div class="hero-section">

**ReactOS Gaming 1.0.0** (`NT 6.0.6002 SP2` · rama `feat/nt6-integration`)

Sistema operativo open-source orientado a juegos, hardware físico real y aplicaciones modernas sobre **Dual Kernel NT 5.2 / NT 6.x**, **ACPI SMP multinúcleo**, **driver WDDM propietario NVIDIA 365.19**, **compositor DWM**, **audio HD limpio**, **NDIS 6.0**, **Google Chrome 158** y **Steam**.

<div class="hero-badges">
  <StatusBadge status="stable" label="ReactOS Gaming 1.0.0" />
  <StatusBadge status="beta" label="Escritorio 100% por GPU (Sin Híbrido)" />
  <StatusBadge status="beta" label="Apps 3D Abriendo por OpenGL HW" />
  <StatusBadge status="experimental" label="DWM G2·G3·G4 Cerradas" />
  <StatusBadge status="usable" label="Chrome 158 Sandbox + Descargas" />
  <StatusBadge status="usable" label="Audio ALC662 Limpio (PC Real)" />
</div>

</div>

<div class="callout good">

**Hito histórico confirmado en hardware real (NVIDIA GeForce GT 710 · 1–3 dic 2026):**
- **Presentación del escritorio 100% por GPU (fin del modo híbrido):** el escritorio GDI ya **no** depende de copias CPU/PRAMIN; toda la presentación del escritorio la ejecuta directamente la GPU NVIDIA mediante `D3DKMDT_STANDARDALLOCATION_SHADOWSURFACE` y su motor Blit hardware (`SHADOW NVIDIA OK`, 0 copias PRAMIN).
- **Programas 3D abriendo y presentando por OpenGL hardware:** las aplicaciones 3D reales (`GPU Caps Viewer / Tessellation`, `NvStereoUtilityOGL`) ya abren, renderizan y presentan directamente en pantalla a través del ICD propietario `nvoglv32.dll` en la GT 710 física (`grctx=0x40020004`, recorte GDI/OpenGL, movimiento, redimensionado y pantalla completa).
- **Además:** **1,103 commits** (`HEAD b1b3bc02e2f`), puertas **DWM G2, G3 y G4 cerradas** + escena persistente con arbitraje de scanout, **audio limpio en Intel H81 + ALC662**, **Google Chrome 158** completo (multipestaña SMP, YouTube y descargas) y **SteamCMD / Steam x32 WebUI** operativos.

</div>

---

## Estado Global y Progreso por Subsistema

<ProgressBars />

<ChartBars title="Progreso Estimado por Subsistema (3 dic 2026)" />

---

## Hitos Más Recientes (Línea de Tiempo)

Vista rápida de los avances principales de los últimos días. Puedes explorar los **18 hitos completos desde septiembre hasta diciembre de 2026** con filtros por categoría, búsqueda y commits en la [Línea de Tiempo completa](/dashboard/linea-tiempo).

<TimelineView :compact="true" :limit="6" />

---

## ¿En qué módulos estamos trabajando actualmente?

| Área / Módulo | Rutas clave | Estado | Avance | Foco actual (Dic 2026) |
|---|---|---|---|---|
| **DWM Escena Persistente** | `win32ss/dwm/milcore/`, `drivers/wddm/dxgkrnl/dxgcompositor.c` | <StatusBadge status="experimental" /> | **55%** | Validar visualmente en GT 710 `dwm-scene4.iso` (arbitraje de scanout, `IOCTL_DXGKRNL_COMPOSITOR_PRESENT` + z-order + HRGN clipping). |
| **WDDM NVIDIA (P5 / Hotplug)** | `drivers/wddm/dxgkrnl/dxgwddm.c`, `dxgwvidpn.c`, `cdddisp.c` | <StatusBadge status="beta" /> | **72%** | Cerrar teardown `0x9c0` (`__wglImpCreateDc`), `ST_VA_UPDATE` `0xc00000e8`, prueba física VGA↔HDMI y cursor por hardware. |
| **Steam x32 Cliente GUI** | `drivers/network/afd/`, `dll/win32/ws2_32/`, `tools/nt6/steam/` | <StatusBadge status="alpha" /> | **50%** | Extraer minidump del CHECK en `steamwebhelper.exe` (`libcef.dll+0x4C36732`) tras conectar WebUI/WebSocket. |
| **Núcleo SMP & Energía** | `ntoskrnl/ke/`, `ntoskrnl/po/`, `hal/halx86/apic/` | <StatusBadge status="beta" /> | **85%** | Apagado/reinicio ACPI limpio (`PoStartNextPowerIrp`), PCI MSI/MSI-X y clases pendientes de `Mm`. |
| **Red NDIS 6.0 Realtek** | `drivers/network/ndis/ndis/ndis6.c`, `boot/bootdata/livecd/rtlh86.sys` | <StatusBadge status="usable" /> | **78%** | Validación completa en placa física de `rtlh86.sys` (`netrtlh86.inf`) y timeout de `Nt6Ndis6Pnp`. |
| **Direct3D sobre WDDM** | `win32ss/gdi/ntgdi/d3dkmt.c`, `dll/directx/wine/` | <StatusBadge status="alpha" /> | **50%** | Completar los 25 exports `D3DKMT*` de D3D11 (fences monitorizados / recursos compartidos) e integrar `nvd3dum.dll`. |

---

## Últimos Commits en `feat/nt6-integration`

| Commit | Fecha | Descripción |
|---|---|---|
| `b1b3bc02e2f` | 3 dic 2026 | `[NT6] DWM: arbitrar la presentacion de escritorio` |
| `b18ec816335` | 3 dic 2026 | `[NT6] DWM: despachar presentacion de la escena` |
| `5f41e4f17b0` | 2 dic 2026 | `[NT6] DWM: componer escena persistente con z-order` |
| `20bd643a671` | 2 dic 2026 | `[NT6] Documentar baseline estable de hotplug` |
| `572aafeed5a` | 2 dic 2026 | `[NT6] WDDM: no recrear el PDEV inicial` |
| `c37608e113c` | 2 dic 2026 | `[NT6] WDDM: permitir liberar LDEV interno` |
| `cbed1aab8b8` | 2 dic 2026 | `[NT6] WDDM: conectar hotplug con recreacion de PDEV` |
| `e8ea21dff7c` | 2 dic 2026 | `[NT6] WDDM: seleccionar el modo real del monitor` |
| `587b7ad0bd5` | 2 dic 2026 | `[NT6] WDDM: recortar GDI alrededor de OpenGL` |
| `7c6d0bf6081` | 2 dic 2026 | `[NT6] WDDM: presentar sombra GDI mediante NVIDIA` |
| `2cff0e83934` | 2 dic 2026 | `[NT6] Documentar cierre G4 de DWM experimental` |
| `5b8149aab64` | 2 dic 2026 | `[NT6] Documentar cierre G3 de superficies compartidas` |
| `e47770d7d63` | 1 dic 2026 | `[NT6] Documentar hito OpenGL en GT 710` |

---

## Navegación Rápida

| Sección | Qué encontrarás | Enlace |
|---|---|---|
| **Línea de Tiempo e Hitos** | Evolución interactiva de los 1,102 commits y 18 grandes hitos con filtros y evidencia | [Abrir Línea de Tiempo](/dashboard/linea-tiempo) |
| **Estado de Sistemas y Módulos** | Desglose profundo de los 13 subsistemas: estado, %, qué funciona y trabajo activo | [Abrir Dashboard](/dashboard/estado-sistemas) |
| **Mapa Interactivo del Sistema** | 26 módulos organizados en 5 capas arquitectónicas con donut de estado en vivo | [Abrir Mapa](/mapa-sistema) |
| **DWM y Compositor GPU** | Puertas G2/G3/G4 cerradas, superficies por HWND y escena persistente `milcore` | [Ver DWM](/gaming/dwm-compositor) |
| **Chrome 158, Steam y VLC** | Arquitectura de soporte para navegador moderno, SteamCMD, Steam x32 y multimedia | [Ver Aplicaciones](/usermode/chrome-steam) |
| **Hardware Real Validado** | Placa BIOSTAR H81MHV3, i3-4170 SMP 4 hilos, GT 710 WDDM, ALC662 y RTL8136/8168 | [Ver Hardware](/dashboard/hardware) |
| **Compilar de Inicio a Fin** | Guía completa desde cero: RosBE, CMake/Ninja, flags NT6/WDDM/DWM, QEMU y USB real | [Abrir Guía de Compilación](/dev/construir-inicio-a-fin) |
| **Hoja de Ruta y Puertas G1–G8** | Progreso real de las puertas de aceptación y versiones `1.0.0-beta`, `1.1.0` y `1.2.0` | [Ver Roadmap](/dashboard/roadmap) |

---

> **Nota legal de contribución:** Si has tenido acceso a código fuente propietario de Microsoft Windows (incluido el Windows Research Kernel o filtraciones), no podemos aceptar contribuciones de código por motivos de derechos de autor. Consulta `CONTRIBUTING.md` antes de enviar Pull Requests.
