# Red: TCP/IP, AFD, Winsock, IPv6 Loopback y TLS 1.2

<StatusBadge status="usable" /> **Avance estimado: 78%** · Verificado con Chrome 158 (HTTPS, GitHub, YouTube), SteamCMD (depot 67.8 MB) y Steam x32 WebUI

---

## Componentes y Mejoras Clave en `feat/nt6-integration`

| Módulo | Rutas | Avances verificados (Nov 2026) |
|---|---|---|
| **Schannel / TLS 1.2** | `dll/win32/schannel/`, `boot/bootdata/caroots.inf` | Cifrado moderno AES-128/256-GCM + ECDHE y certificados raíz actualizados; verificado contra GitHub, Google y 5 servidores de Valve. |
| **Winsock / `ws2_32` / `msafd`** | `dll/win32/ws2_32/`, `dll/win32/msafd/` | Emulación de loopback **IPv6 sobre IPv4 (`::1` ↔ `127.0.0.1`)** en catálogo Winsock (`65c91f36e9f`), `GetAddrInfoExCancel`, `SO_UPDATE_ACCEPT_CONTEXT` y `SIO_KEEPALIVE_VALS` para Chrome y Steam. |
| **AFD (`afd.sys`)** | `drivers/network/afd/` | **Super-accept de Chromium y Steam** (`42ca1c79337`, `25348a64d42` corrigiendo máscara `FILE_READ_DATA \| FILE_WRITE_DATA` en lugar de `FILE_ALL_ACCESS` → elimina `WSAEACCES 10013`) y fix de doble `IoFreeMdl` en `AfdGetSockName` (`88c36023a52`). |
| **TCP/IP (`tcpip.sys`) & `iphlpapi`** | `drivers/network/tcpip/`, `dll/win32/iphlpapi/` | Fix de carrera SMP en `ADDRESS_FILE->RefCount` y deadlock en `AddressFileList` (`e12aef04b2d`); consulta segura de dirección en sockets no conectados sin `ASSERT` (`4f3b9dca43e`); filtrado de entidades MIB en `iphlpapi` (`e8efc65603f`). |

---

## Limitaciones Conocidas y Pendientes

- **IPv6:** emulación funcional solo para loopback (`::1` ↔ `127.0.0.1`) y direcciones mapeadas; no hay pila IPv6 nativa completa aún (planeada para v1.2.0).
- `WSPDisconnectEx` y `NotifyAddrChange` (modo overlapped) continúan como stubs.
- En investigación un cuelgue ocasional de `LibTCPClose` observado al cerrar `crashpad` en Chrome.
