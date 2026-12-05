# Línea de Tiempo e Hitos de ReactOS Gaming

Esta vista cronológica interactiva documenta la evolución completa de la rama **`feat/nt6-integration`** (y su punto de partida en `main`) basada directamente en el historial de Git (**794 commits**, **1,490 archivos**, **+123,389 líneas**) y en las validaciones confirmadas en hardware físico real.

Usa los filtros por categoría, el interruptor **«Solo hitos mayores»**, el orden cronológico o el buscador para inspeccionar cualquier avance, commit o subsistema.

<TimelineView />

---

## Resumen de Etapas del Proyecto

| Etapa / Plan | Periodo | Estado | Logro Principal Verificado |
|---|---|---|---|
| **Base Gaming (`main`)** | Sep 2026 | <StatusBadge status="usable" /> | Halo CE jugable a 30–60 FPS en GT 710 sobre XDDM 353.62 (`7846249175b`). |
| **Etapas 0–3: Cimientos NT 6.0** | 20–23 oct 2026 | <StatusBadge status="stable" /> | Dual Kernel `6.0.6002 SP2`, API Sets, KSE `versionlie` por módulo y arnés headless `regtest.py`. |
| **Etapas 4–6: Núcleo WDDM R0–R5** | 25 oct – 5 nov 2026 | <StatusBadge status="stable" /> | `dxgkrnl.sys`, 60 `D3DKMT*`, VidPn, Alloc, Sync, Scheduler, Ownership, DEVPKEYs y 271/271 pruebas en verde. |
| **Etapa 6.29–6.30: Carga NVIDIA 365.19** | 5–14 nov 2026 | <StatusBadge status="beta" /> | 286 imports resueltos, fix de `nvlddmkm+0xAF384`, ISR y `StartDevice` limpio en GT 710 real. |
| **Etapa 9 (Inicial): Salida Física NVIDIA** | 15–20 nov 2026 | <StatusBadge status="usable" /> | `CommitVidPn` enciende monitor real, escritorio `1024×768×32`, ejecución GPU en nodo 6 y fences. |
| **Etapa 7: Audio, Caelum y Boot Gaming** | 20–21 nov 2026 | <StatusBadge status="stable" /> | WASAPI shared-mode, FFmpeg 8.1.1 LGPL (14/14), tema Caelum Win7 y animación RLE4 GPU-fan. |
| **Etapa 8: SteamCMD, CNG y NDIS 6.0** | 21–22 nov 2026 | <StatusBadge status="usable" /> | SteamCMD descarga depot real de 67.8 MB; `ksecdd` CNG 104/104; NDIS 6.0 (35 exports + `e1000n6`). |
| **Hardware Real SMP + WaveRT** | 23–24 nov 2026 | <StatusBadge status="usable" /> | Escritorio ACPI SMP 4 hilos confirmado en placa H81 + `RTKVHDA.sys` WaveRT sin Código 10. |
| **Chrome 158 + Marca 1.0.0 + Audio Real** | 24–28 nov 2026 | <StatusBadge status="usable" /> | Chrome 158 con sandbox, 60 Hz, multipestaña SMP y descargas; audio ALC662 limpio en PC real; ReactOS Gaming 1.0.0; Steam WebUI conectado. |
| **Hito OpenGL 3D GT 710 + DWM G2–G4 + GDI GPU** | 29 nov – 3 dic 2026 | <StatusBadge status="beta" /> | `grctx=0x40020004`, OpenGL 3D real en GT 710, GDI `SHADOWSURFACE` por GPU sin PRAMIN, Puertas DWM G2/G3/G4 cerradas, modos dinámicos, cursor hardware y escena persistente arbitrada. |
| **WDDM Resolución 100% + USB Hot-Plug + Apagado PnP** | 3–5 dic 2026 | <StatusBadge status="beta" /> | Cambio de resolución en vivo cerrado al 100% en GT 710 (`2815f859d76`), reciclaje VRAM/apertura, drivers NVIDIA en `reactos.cab`, hot-plug USB 2.0 seguro y apagado PnP *bottom-up* (`91133a20e56`). |
| **Steam 2026 GUI Completo + Btrfs & Setup Multi-Partición** | 5 dic 2026 | <StatusBadge status="usable" /> | Cliente Steam 2026 GUI operativo (login, chat, tienda, noticias, biblioteca a 25–60 FPS en GT 710) + Btrfs `BOOT_START` / SSE4.2 / reporte NTFS / fin BugCheck `0xCA` + formateo multi-partición en instalador GUI (`ec4dc1cf25d`). |
