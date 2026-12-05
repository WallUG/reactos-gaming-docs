# Google Chrome 158, Steam y Aplicaciones Modernas

Uno de los mayores saltos de **ReactOS Gaming 1.0.0** es la capacidad de instalar y ejecutar software moderno de Windows (2024–2026) sin parches en los binarios de las aplicaciones.

---

## Google Chrome 158 (`158.0.8127.89`)

<StatusBadge status="usable" /> **Avance estimado: 88%** · Verificado en ISO Release y en PC real SMP de 4 núcleos (`docs/nt6/CHROMIUM-NT6.md`)

### Qué funciona hoy (Verificado)
- **Instalador oficial sin hacks:** `ChromeStandaloneSetup.exe` (GoogleUpdater 159 + Chrome 158) se instala de forma silenciosa (`/silent /install`) o interactiva.
- **Sandbox multiproceso activo:** Chrome corre **sin `--no-sandbox`** gracias a la implementación real de niveles de integridad de tokens Vista+, restricciones de Job UI, `NtCompareObjects`, `NtCancelIoFileEx` y `ProcessHandleTable`.
- **Navegación HTTPS y web moderna:** carga y renderiza `https://example.com/`, GitHub, Wikipedia, Google reCAPTCHA y YouTube con Schannel TLS 1.2 (AES-GCM + ECDHE + CAs actuales) y verificación ECDSA P-256/P-384 en `bcrypt.dll`.
- **Rendimiento fluido a 60 Hz:** tras corregir PAT Write-Combining, añadir shadow buffer en `framebuf.dll` y arreglar el bug de tasa de refresco 1 Hz → 60 Hz (`fc28bdd0567`), Chrome pasó de **0.05 FPS a 17–19 FPS en QEMU TCG** y **25–30 FPS en PC real**.
- **Estabilidad multipestaña en SMP real (28 nov, `ed5cac302a6`):** la multiplexación de `RtlRegisterWait` (63 handles/hilo en `sdk/lib/rtl/threadpool.c`) redujo los hilos del proceso Browser de **244 a 47–52**, y los fixes de lost-wakeup en `CondVar`/`KeyedEvent` eliminaron los congelamientos *"La página no responde"* en PC físico de 4 núcleos.
- **Audio de YouTube sin cortes:** WASAPI shared-mode (`mmdevapi.dll`) + `timeBeginPeriod(1)` logran **36.41 s continuos con 0.000% dropouts** en QEMU y reproducción completamente limpia en hardware físico Intel H81 + Realtek ALC662.
- **Descargas y diálogos nativos (28 nov, `df6247549da`):** la implementación de `CFileOperation` (`CLSID_FileOperation` en `shell32.dll`) y de los Common Item Dialogs Vista+ (`CLSID_FileOpenDialog`, `CLSID_FileSaveDialog` en `comdlg32/itemdlg_ros.c`) permite descargas completas desde `httpbin.org` y GitHub (`state=1`, `interrupt_reason=0`) y abrir el selector nativo de carpetas/archivos.

### Pendiente en Chrome 158
- Activar y validar aceleración GPU hardware (ANGLE sobre WDDM NVIDIA GT 710) una vez cerradas las puertas G5/G6.
- Investigar un cuelgue esporádico de `LibTCPClose` observado en `crashpad`.

---

## Steam 2026: Cliente de Escritorio GUI y `steamcmd.exe`

### 1. Steam 2026 (Cliente de Escritorio GUI x32) — <StatusBadge status="beta" /> (**~85%**)

<div class="callout good">

**Hito mayor verificado en hardware real (5 dic 2026 · NVIDIA GeForce GT 710 WDDM):**
El cliente oficial de escritorio **Steam 2026** ya funciona de extremo a extremo sin parches en sus binarios: **inicio de sesión, lista y chat de amigos, tienda/portada, noticias y biblioteca completa de juegos** a **25–60 FPS**.

</div>

#### Qué funciona hoy (Verificado en PC físico)
- **Flujo completo del cliente oficial:** instalación, autoactualización, inicio de sesión, navegación por la tienda, noticias, lista/chat de amigos y visualización de toda la biblioteca de juegos.
- **Correcciones clave que desbloquearon CEF y la UI moderna (3–5 dic 2026):**
  - **Red AFD / Winsock (`defdd9a9626`, `96f4a89db9e`):** fragmentación de envíos stream superiores a 8 KB en `afd.sys` (`AfdConnectedSocketWriteData`) e implementación de `WSPDisconnectEx` sobre `IOCTL_AFD_DISCONNECT` en `msafd.dll`, sumado al loopback IPv6 (`::1 ↔ 127.0.0.1`), `SIO_KEEPALIVE_VALS` y `AfdSuperAccept` ya operativos.
  - **Tema oscuro moderno Win10 (`defdd9a9626`):** exportación e implementación de los ordinales Dark Mode de Windows 10 en `uxtheme.dll` (**104** y **132–139**).
  - **DXGI / D3D11 / WineD3D (`892613f8f10`, `2d8bbc9bd12`, `10e098bc4b5`, `defdd9a9626`):** `SwapChain2/3`, `CheckFormatSupport`, `FeatureSupport`, formatos `B8G8R8A8_SRGB`/`R8G8B8A8`, reporte de versión de driver WDDM moderna (`31.0.x.x`) para evitar la blocklist GPU de Chromium/ANGLE y fallback de presentación GDI para swapchains.
  - **Gestor de memoria del kernel (`96f4a89db9e`, `3392c5830d6`):** atención O(1) a consultas y fallos sobre `VadDevicePhysicalMemory` y red de seguridad `MmDeleteProcessAddressSpace` segura dentro de regiones críticas.
  - **Fluidez de UI (`9ceb7185f80`):** retirada de spam de logs seriales en rutas calientes dentro de `UserEnterExclusive` (`windc.c`, `region.c`, `glsl_shader.c`).
- **Bibliotecas de juegos >4 GiB en Btrfs (`95517967475`, `8b6c0762ea3`, `ec4dc1cf25d`):** gracias a que el instalador GUI permite crear `C:` en FAT32 + `D:` en Btrfs, a que `btrfs.sys` arranca de serie (`BOOT_START`) con CRC32C por hardware SSE4.2 y a que reporta `"NTFS"` a aplicaciones Win32 normales, Steam puede añadir bibliotecas en `D:\` para descargar juegos modernos que superan el límite de 4 GiB de FAT32 sin configuración manual.

#### Siguiente paso en Steam 2026
- Validar descargas de gran tamaño y ejecución de títulos comerciales (por ejemplo *Left 4 Dead 2* / motor Source / Direct3D 9) instalados en partición `D:` Btrfs sobre la GT 710 WDDM.

### 2. SteamCMD (CLI) — <StatusBadge status="usable" /> (**~90%**)
Verificado completamente (`f5d53e7ccbb`, 21 nov 2026):
- Valida TLS 1.2 contra los 5 endpoints de Valve.
- Se autoactualiza descargando e instalando **43.5 MB** sin errores.
- Se conecta por WebSocket a los Content Managers de Valve gracias a `GetQueuedCompletionStatusEx` (**74/74 pruebas**) y al fix de `RtlTryAcquireSRWLockShared`.
- Inicia sesión anónima y **descarga y verifica íntegramente un depot real de 67.8 MB (App 1007)**.
- Permite descargar bibliotecas de juegos en particiones Btrfs (superando el límite de 4 GiB de FAT32).

---

## VLC Media Player `3.0.23`

<StatusBadge status="usable" />

El 27 de noviembre (`99c1e8f51d7`) se resolvió el crash de arranque (`0xc0000005` en `libvlccore.dll`) moviendo `WaitOnAddress` / `WakeByAddressSingle` / `WakeByAddressAll` de `kernel32` hacia `kernelbase_ros.dll`, respetando la resolución real de API Sets de Windows 8/10 que espera `libvlccore`.
