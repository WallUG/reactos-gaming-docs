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

## Steam: `steamcmd.exe` y Cliente Steam x32 GUI

### 1. SteamCMD (CLI) — <StatusBadge status="usable" /> (**~90%**)
Verificado completamente en `docs/nt6/ETAPA8-STEAM.md` (`f5d53e7ccbb`, 21 nov 2026):
- Valida TLS 1.2 contra los 5 endpoints de Valve.
- Se autoactualiza descargando e instalando **43.5 MB** sin errores.
- Se conecta por WebSocket a los Content Managers de Valve gracias a `GetQueuedCompletionStatusEx` (**74/74 pruebas**) y al fix de `RtlTryAcquireSRWLockShared`.
- Inicia sesión anónima y **descarga y verifica íntegramente un depot real de 67.8 MB (App 1007)**.
- Permite descargar bibliotecas de juegos en particiones Btrfs (superando el límite de 4 GiB de FAT32).

### 2. Steam x32 (Cliente de Escritorio GUI) — <StatusBadge status="alpha" /> (**~50%**)
Hitos logrados el 28–29 nov 2026 (`65c91f36e9f`, `25348a64d42`, `e8efc65603f`):
- **Auditoría de dependencias limpia:** 0 DLLs faltantes y 0 símbolos estáticos faltantes en los 19 binarios principales de Steam x32 y CEF.
- **Emulación IPv6 loopback (`AF_INET6`):** se añadió entrada `AF_INET6` al catálogo de Winsock mapeando `::1` ↔ `127.0.0.1` (eliminando `WSAEAFNOSUPPORT 10047`).
- **`SIO_KEEPALIVE_VALS` y `AfdSuperAccept`:** se corrigió la máscara de acceso en `AfdSuperAccept` (`FILE_READ_DATA | FILE_WRITE_DATA` en lugar de `FILE_ALL_ACCESS`, eliminando `WSAEACCES 10013`) y el filtrado MIB en `iphlpapi`.
- **Resultado verificado:** el transporte local `WebUITransport` inicializa y acepta conexiones WebSocket (`WebUITransport: Connection from: 127.0.0.1:49159`) y `steam.exe` permanece vivo mostrando su interfaz nativa (con `-noassert` y `STEAM_ENABLE_SHADER_CACHE_MANAGEMENT=0`).
- **Bloqueo activo en curso:** el proceso embebido `steamwebhelper.exe` (CEF Chromium 126) dispara un `CHECK` (`STATUS_BREAKPOINT` en `libcef.dll+0x4C36732`). Próximo paso: extraer la pila exacta desde el minidump `.dmp` de crashpad y validar el backend de renderizado CEF.

---

## VLC Media Player `3.0.23`

<StatusBadge status="usable" />

El 27 de noviembre (`99c1e8f51d7`) se resolvió el crash de arranque (`0xc0000005` en `libvlccore.dll`) moviendo `WaitOnAddress` / `WakeByAddressSingle` / `WakeByAddressAll` de `kernel32` hacia `kernelbase_ros.dll`, respetando la resolución real de API Sets de Windows 8/10 que espera `libvlccore`.
