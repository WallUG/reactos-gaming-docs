# Dashboard: Soporte de Hardware Real

Todas las validaciones críticas de GPU WDDM, SMP multinúcleo y audio HD de ReactOS Gaming 1.0.0 se ejecutan sobre **hardware físico real** con captura de consola serie a `115200 8N1` (`MobaXterm` + `tools/nt6/hwlog.py`).

## Banco de Pruebas Físico Principal

| Componente | Modelo físico | Driver / Pila en ReactOS Gaming | Estado | Evidencia verificada (Dic 2026) |
|---|---|---|---|---|
| **Placa Base** | BIOSTAR H81MHV3 (Intel H81 Lynx Point) | `acpi.sys`, `pci.sys`, `storahci.sys` | <StatusBadge status="usable" /> | Arranque ACPI SMP 4 hilos + DMA AHCI de 64 bits hasta escritorio completo. |
| **Procesador** | Intel Core i3-4170 (2C / 4T Haswell) | `halmacpi.dll` + `ntkrnlmp.exe` | <StatusBadge status="beta" /> | **4 hilos ACPI SMP confirmados** en placa real, PAT Write-Combining sincronizado por IPI, Chrome multipestaña estable. |
| **GPU** | Gigabyte NVIDIA GeForce GT 710 (`10de:128b`, subsys `1458:400a`, Kepler 2.0 GK208B) | `nvlddmkm.sys` 365.19 + `nvoglv32.dll` + `dxgkrnl.sys` | <StatusBadge status="beta" /> | **Escritorio 100% por GPU** (`SHADOWSURFACE` Blit), **cambio de resolución en vivo cerrado al 100%**, **Steam 2026 GUI (25–60 FPS)**, **apps 3D OpenGL hardware** (`grctx=0x40020004`), recorte `pSrcSubRects` y **cursor por hardware WDDM**. |
| **Audio** | Realtek ALC662 HD Audio (`10ec:0662`) | `hdaudbus.sys` + `portcls.sys` WaveRT + `RTKVHDA.sys` | <StatusBadge status="usable" /> | **Audio limpio confirmado en PC real** tras 6 fixes de coherencia DMA Intel H81 (`af4896d0fda`) y apagado PnP *bottom-up* sin assert con `HDAudBus.sys` (`91133a20e56`). |
| **Red Ethernet** | Realtek RTL8136 / RTL8168 (`10ec:8136/8168`) | `ndis.sys` (NDIS 6.0) + `rtlh86.sys` | <StatusBadge status="beta" /> | Capa miniport NDIS 6.0 (35 exports + puente NDIS 5) validada con `e1000n6` (DHCP/ping 0% pérdida) y carga de `rtlh86.sys`; validación completa con `netrtlh86.inf` en curso. |
| **Memoria RAM** | 4 GB (x86 PAE) | `ntoskrnl/mm/ARM3` | <StatusBadge status="usable" /> | 3,556 MB utilizables; MDLs hasta 2 GB; asignaciones `MmWriteCombined` para aperturas `SYS_NCOH`; consultas/fallos O(1) en `VadDevicePhysicalMemory`. |
| **Almacenamiento** | SATA AHCI / NVMe / USB | `storahci.sys`, `nvme`, `vfatfs`, `btrfs` | <StatusBadge status="usable" /> | FAT32 + **Btrfs lectura/escritura listo de serie** (`BOOT_START`, CRC32C SSE4.2, reporte `"NTFS"` a apps, fin del `BugCheck 0xCA`, setup GUI multi-partición para juegos >4 GiB). |
| **USB** | Intel H81 EHCI / UHCI / OHCI | `usbehci`, `usbuhci`, `usbohci`, `usbhub` | <StatusBadge status="beta" /> | Teclado, ratón y unidades USB 2.0 con **hot-plug corregido** (propagación `DNF_DEVICE_GONE`, sin deadlocks ni STALL EHCI); xHCI (USB 3.0) pendiente para v1.2.0. |

---

## Compatibilidad de GPUs NVIDIA (Driver WDDM 365.19 x86)

El soporte WDDM de ReactOS Gaming se desarrolla sobre el paquete propietario **NVIDIA GeForce 365.19 WHQL (32-bit x86, WDDM 1.x — mayo 2016)** (`nvlddmkm.sys` + `nvoglv32.dll`).

- **Modelo exacto validado físicamente:** **Gigabyte NVIDIA GeForce GT 710** (chip **GK208B**, arquitectura **Kepler 2.0**, `PCI\VEN_10DE&DEV_128B&SUBSYS_400A1458&REV_A1`).
- **Registro PnP actual:** `boot/bootdata/hivesys-nvlddmkm.inf` enlaza automáticamente `PCI\VEN_10DE&DEV_128B`; para probar otro modelo soportado por 365.19 hay que añadir su `PCI\VEN_10DE&DEV_XXXX` en `CriticalDeviceDatabase`.

| Familia / Arquitectura | Era | Series y modelos cubiertos por el driver 365.19 | Estado en ReactOS Gaming | Notas técnicas |
|---|---|---|---|---|
| **Kepler 2.0 (GK208B)** | 2014–2016 | **NVIDIA GeForce GT 710** (`10DE:128B` — modelo validado: **Gigabyte `1458:400A`**) | <StatusBadge status="beta" label="Validada HW" /> | Escritorio 100% GPU (`SHADOWSURFACE`), OpenGL 3D real (`nvoglv32.dll`), recorte `pSrcSubRects` y cursor por hardware WDDM. |
| **Kepler (GK104 / GK106 / GK107 / GK110 / GK208)** | 2012–2016 | **GeForce 600 / 700 / TITAN:** GT 630/640 (Kepler), GTX 650 / 650 Ti / 650 Ti BOOST, GTX 660 / 660 Ti, GTX 670, GTX 680, GTX 690, GT 720, GT 730 (Kepler), GT 740, GTX 760 / 760 Ti, GTX 770, GTX 780 / 780 Ti, GTX TITAN / TITAN Black / TITAN Z | <StatusBadge status="experimental" label="Teórica (misma arq.)" /> | Mayor probabilidad de compatibilidad directa: comparte motor de display, paginación y formato PTE con la GT 710 (GK208). |
| **Maxwell 1.ª y 2.ª gen. (GM107 / GM200 / GM204 / GM206)** | 2014–2016 | **GeForce 700 (GM107) / 900 / TITAN X:** GTX 745, GTX 750, GTX 750 Ti, GTX 950, GTX 960, GTX 970, GTX 980, GTX 980 Ti, GTX TITAN X (Maxwell) | <StatusBadge status="alpha" label="Teórica (driver)" /> | Soportada por 365.19 x86; sin probar en HW real (requiere Device ID y validación de paginación/firmware). |
| **Fermi (GF100–GF119)** | 2010–2012 | **GeForce 400 / 500 / OEM 600–700:** GT 420 / 430 / 440, GTS 450, GTX 460 / 465 / 470 / 480, GeForce 510, GT 520 / 530 / 545, GTX 550 Ti / 555 / 560 / 560 Ti / 570 / 580 / 590, GeForce 605, GT 610 / 620 / 630 (Fermi), GT 705 / 730 (Fermi) | <StatusBadge status="alpha" label="Teórica (driver)" /> | Soportada por 365.19 x86; arquitectura anterior a Kepler, sin probar en HW real. |
| **Tesla (GeForce 8 / 9 / 100 / 200 / 300)** | 2006–2009 | G80–GT218 (8800, 9800, GT 210–240, GTX 260–295, serie 300) | <StatusBadge status="planned" label="No soportada" /> | Rama legacy 342.xx (fuera de 365.19). Fallback automático a VESA/VBE 32-bit. |
| **Pascal y posteriores (GTX 10 / 16 / RTX 20–40+)** | 2016–actual | GP10x, TU10x, GA10x, AD10x | <StatusBadge status="planned" label="No soportada" /> | Requieren drivers ≥ 368.xx / WDDM 2.x. Fallback automático a VESA/VBE 32-bit (`vgapnp.sys` + `framebuf.dll`). |

---

## Evolución en Hardware Real (GT 710 + H81)

### GPU NVIDIA GeForce GT 710 — Del Paso 15 al Renderizado 3D y DWM

1. **Nov 5–14:** Carga del miniport propietario `nvlddmkm.sys 365.19` (286 imports + fix crash `AF384` + `StartDevice` OK).
2. **Nov 15–20:** `CommitVidPn` enciende la salida física real; escritorio `1024×768×32` inicialmente por PRAMIN CPU; comandos GPU y fences confirmados.
3. **Dic 1 (Hito 3D):** `FillVram` tras `OpenAllocation` enlaza el Context Save Area (`grctx=0x40020004`), superando el Paso 15. **GPU Caps Viewer** y **NvStereoUtilityOGL** renderizan OpenGL 3D real en la GT 710 (`1,265` y `442` `D3DKMTPresent -> 0x0`).
4. **Dic 1–2 (DWM G2, G3, G4):** Staging VRAM→CPU→compositor→primary, superficies compartidas reales por `HWND` (`dwmsharetest PASS`) y modo experimental A/B (`OFF` por defecto) validados en la GT 710.
5. **Dic 2 (Fin del modo híbrido — Escritorio 100% por GPU):** La presentación del escritorio deja de ser híbrida CPU/PRAMIN: ahora la GPU NVIDIA presenta todo el escritorio GDI mediante `D3DKMDT_STANDARDALLOCATION_SHADOWSURFACE` y su motor Blit (`SHADOW NVIDIA OK`, 372 `Present -> 0x0`, **0 copias PRAMIN**), con recorte alrededor de programas 3D OpenGL y modos dinámicos (`DxgkDdiRecommendMonitorModes`).
6. **Dic 3–5 (Resolución en vivo 100%, Cursor HW, Steam 2026 GUI y Empaquetado):** Cierre definitivo del cambio dinámico de resolución en vivo (`2815f859d76`: orden global de locks, drenaje de fences, rollback `LastGood`, cursor seguro a `>DISPATCH_LEVEL`, ciclo de vida por PDEV), reciclaje/coalescing de rangos VRAM/apertura (`8dfa52a7dcf`), cursor por hardware WDDM (`180e971338b`), instalación automática de drivers NVIDIA vía `reactos.cab` (`0b680d992b7`) y **Steam 2026 GUI funcionando a 25–60 FPS** en la GT 710 real.
7. **Pendiente en GT 710:** Validación de juegos comerciales desde Steam en partición `D:` Btrfs, validación visual de la escena DWM NT 6.1 reducida (`ad5f6489e46`), prueba física de reconexión en caliente VGA↔HDMI, cierre del teardown `0x9c0` y `ST_VA_UPDATE` `0xc00000e8`.

### Audio Intel H81 + Realtek ALC662

El 28 de noviembre (`af4896d0fda`) se cerraron los 6 fallos de coherencia DMA de Intel HDA pre-Skylake (`pci_write_cfg_dword`, `TCSEL` + PCIe No-Snoop `DEVC.NSNPEN`, `MmNonCached` en CORB/RIRB/BDL/posbuf, lectura hardware `SD_LPIBA` y `BlockAlign` + `clflush`), confirmándose **audio completamente limpio en la placa real** tanto en el sistema como en Chrome/YouTube.

---

## Soporte de Máquinas Virtuales y Reglas de Prueba

| Entorno | Uso principal | Estado | Notas técnicas |
|---|---|---|---|
| **QEMU / KVM (`-M q35`, `e1000`, `ac97`)** | Regresión automatizada (`smoke.py`, `regtest.py`, `apprun.py`, `audiorun.py`, `ndis6run.py`) | <StatusBadge status="stable" /> | Valida arranque, 96 suites de regresión, Chrome 158 (17–19 FPS), descargas, WASAPI (0% dropouts), SteamCMD y NDIS 6 (`e1000n6`). |
| **QEMU con `pci-testdev` (GT 710 falsa)** | Pruebas de interfaz y contrato `dxgkrnl` (`bench-nvidia.py`) | <StatusBadge status="usable" /> | Útil para probar inicialización/contratos; **no** sustituye a la GT 710 real (carece de VBIOS e interrupciones reales de Kepler). |
| **VirtualBox / VMware** | Pruebas básicas sin aceleración WDDM | <StatusBadge status="alpha" /> | Sin Guest Additions WDDM propios; no recomendado para pruebas 3D. |
