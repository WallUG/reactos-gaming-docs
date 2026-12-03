# Dashboard: Soporte de Hardware Real

Todas las validaciones críticas de GPU WDDM, SMP multinúcleo y audio HD de ReactOS Gaming 1.0.0 se ejecutan sobre **hardware físico real** con captura de consola serie a `115200 8N1` (`MobaXterm` + `tools/nt6/hwlog.py`).

## Banco de Pruebas Físico Principal

| Componente | Modelo físico | Driver / Pila en ReactOS Gaming | Estado | Evidencia verificada (Dic 2026) |
|---|---|---|---|---|
| **Placa Base** | BIOSTAR H81MHV3 (Intel H81 Lynx Point) | `acpi.sys`, `pci.sys`, `storahci.sys` | <StatusBadge status="usable" /> | Arranque ACPI SMP 4 hilos + DMA AHCI de 64 bits hasta escritorio completo. |
| **Procesador** | Intel Core i3-4170 (2C / 4T Haswell) | `halmacpi.dll` + `ntkrnlmp.exe` | <StatusBadge status="beta" /> | **4 hilos ACPI SMP confirmados** en placa real, PAT Write-Combining sincronizado por IPI, Chrome multipestaña estable. |
| **GPU** | NVIDIA GeForce GT 710 (`10de:128b`, Kepler GK208) | `nvlddmkm.sys` 365.19 + `nvoglv32.dll` + `dxgkrnl.sys` | <StatusBadge status="beta" /> | **Presentación del escritorio 100% por GPU (ya no híbrida CPU/PRAMIN)** vía `SHADOWSURFACE` Blit, **programas 3D abriendo y presentando por OpenGL hardware** (`grctx=0x40020004`, 1,265 `Present -> 0x0`), DWM G2/G3/G4 cerradas y modos dinámicos del monitor. |
| **Audio** | Realtek ALC662 HD Audio (`10ec:0662`) | `hdaudbus.sys` + `portcls.sys` WaveRT + `RTKVHDA.sys` | <StatusBadge status="usable" /> | **Audio limpio confirmado en PC real** tras 6 fixes de coherencia DMA Intel H81 (`af4896d0fda`): sonidos del sistema y Chrome/YouTube sin distorsión ni clics. |
| **Red Ethernet** | Realtek RTL8136 / RTL8168 (`10ec:8136/8168`) | `ndis.sys` (NDIS 6.0) + `rtlh86.sys` | <StatusBadge status="beta" /> | Capa miniport NDIS 6.0 (35 exports + puente NDIS 5) validada con `e1000n6` (DHCP/ping 0% pérdida) y carga de `rtlh86.sys`; validación completa con `netrtlh86.inf` en curso. |
| **Memoria RAM** | 4 GB (x86 PAE) | `ntoskrnl/mm/ARM3` | <StatusBadge status="usable" /> | 3,556 MB utilizables; MDLs hasta 2 GB; asignaciones `MmWriteCombined` para aperturas `SYS_NCOH`. |
| **Almacenamiento** | SATA AHCI / NVMe / USB | `storahci.sys`, `nvme`, `vfatfs`, `btrfs` | <StatusBadge status="usable" /> | FAT32, Btrfs (archivos >4 GiB para juegos Steam), NTFS experimental y Ext2/3/4. |
| **USB** | Intel H81 EHCI / UHCI / OHCI | `usbehci`, `usbuhci`, `usbohci`, `usbhub` | <StatusBadge status="alpha" /> | Teclado, ratón y discos USB 2.0 funcionales; xHCI (USB 3.0) pendiente para v1.2.0. |

---

## Evolución en Hardware Real (GT 710 + H81)

### GPU NVIDIA GeForce GT 710 — Del Paso 15 al Renderizado 3D y DWM

1. **Nov 5–14:** Carga del miniport propietario `nvlddmkm.sys 365.19` (286 imports + fix crash `AF384` + `StartDevice` OK).
2. **Nov 15–20:** `CommitVidPn` enciende la salida física real; escritorio `1024×768×32` inicialmente por PRAMIN CPU; comandos GPU y fences confirmados.
3. **Dic 1 (Hito 3D):** `FillVram` tras `OpenAllocation` enlaza el Context Save Area (`grctx=0x40020004`), superando el Paso 15. **GPU Caps Viewer** y **NvStereoUtilityOGL** renderizan OpenGL 3D real en la GT 710 (`1,265` y `442` `D3DKMTPresent -> 0x0`).
4. **Dic 1–2 (DWM G2, G3, G4):** Staging VRAM→CPU→compositor→primary, superficies compartidas reales por `HWND` (`dwmsharetest PASS`) y modo experimental A/B (`OFF` por defecto) validados en la GT 710.
5. **Dic 2 (Fin del modo híbrido — Escritorio 100% por GPU):** La presentación del escritorio deja de ser híbrida CPU/PRAMIN: ahora la GPU NVIDIA presenta todo el escritorio GDI mediante `D3DKMDT_STANDARDALLOCATION_SHADOWSURFACE` y su motor Blit (`SHADOW NVIDIA OK`, 372 `Present -> 0x0`, **0 copias PRAMIN**), con recorte alrededor de programas 3D OpenGL, modos dinámicos (`DxgkDdiRecommendMonitorModes`) y baseline estable de hotplug PDEV.
6. **Pendiente en GT 710:** Validación visual de la escena persistente DWM (`dwm-scene3.iso`), prueba física de reconexión en caliente VGA↔HDMI, cierre del teardown `0x9c0` y `ST_VA_UPDATE` `0xc00000e8`.

### Audio Intel H81 + Realtek ALC662

El 28 de noviembre (`af4896d0fda`) se cerraron los 6 fallos de coherencia DMA de Intel HDA pre-Skylake (`pci_write_cfg_dword`, `TCSEL` + PCIe No-Snoop `DEVC.NSNPEN`, `MmNonCached` en CORB/RIRB/BDL/posbuf, lectura hardware `SD_LPIBA` y `BlockAlign` + `clflush`), confirmándose **audio completamente limpio en la placa real** tanto en el sistema como en Chrome/YouTube.

---

## Soporte de Máquinas Virtuales y Reglas de Prueba

| Entorno | Uso principal | Estado | Notas técnicas |
|---|---|---|---|
| **QEMU / KVM (`-M q35`, `e1000`, `ac97`)** | Regresión automatizada (`smoke.py`, `regtest.py`, `apprun.py`, `audiorun.py`, `ndis6run.py`) | <StatusBadge status="stable" /> | Valida arranque, 96 suites de regresión, Chrome 158 (17–19 FPS), descargas, WASAPI (0% dropouts), SteamCMD y NDIS 6 (`e1000n6`). |
| **QEMU con `pci-testdev` (GT 710 falsa)** | Pruebas de interfaz y contrato `dxgkrnl` (`bench-nvidia.py`) | <StatusBadge status="usable" /> | Útil para probar inicialización/contratos; **no** sustituye a la GT 710 real (carece de VBIOS e interrupciones reales de Kepler). |
| **VirtualBox / VMware** | Pruebas básicas sin aceleración WDDM | <StatusBadge status="alpha" /> | Sin Guest Additions WDDM propios; no recomendado para pruebas 3D. |
