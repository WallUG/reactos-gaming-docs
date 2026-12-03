# Arnés de Regresión, Pruebas Automatizadas y CI (`tools/nt6`)

<StatusBadge status="stable" /> **Avance estimado: 92%** · 114 herramientas/scripts en `tools/nt6/`, 91 archivos nuevos de pruebas en `modules/rostests/` y publicación automatizada de ISOs

Todo cambio en `feat/nt6-integration` se verifica de forma reproducible con un ecosistema propio de pruebas headless en QEMU/KVM y herramientas de análisis de logs en hardware real.

---

## Herramientas del Arnés (`tools/nt6/`)

| Herramienta | Propósito | Qué verifica |
|---|---|---|
| `smoke.py` | Prueba rápida de arranque | Verifica boot limpio de `bootcd`/`livecd` (con y sin driver NVIDIA) sin bugchecks ni asserts. |
| `regtest.py` | Regresión completa de suites | Ejecuta hasta 96 suites del sistema instalado (`7,447–8,724` pruebas) comparando contra `docs/nt6/regtest-baseline.json`. |
| `apprun.py` | Banco de aplicaciones reales | Inyecta binarios en overlay `qcow2`, ejecuta instaladores/apps (Chrome 158, Steam, VLC, probes), captura PNGs periódicos y extrae `serial.log` + disco de salida. |
| `audiorun.py` | Validación cuantitativa de audio | Captura salida WAV desde QEMU y mide amplitud, frecuencia (440 Hz), continuidad y % de dropouts en WASAPI/WaveOut. |
| `ndis6run.py` / `netrun.py` | Pruebas de red y NDIS 6.0 | Valida `e1000n6.sys` (DHCP, ARP, ping 4/4), TLS 1.2 y conectividad externa. |
| `bench-nvidia.py` | Banco de contrato WDDM | Usa `pci-testdev` emulando IDs de GT 710 para validar inicialización/interfaces `dxgkrnl` (las pruebas reales NVIDIA se hacen siempre en la GT 710 física). |
| `hwlog.py` | Analizador de logs de PC real | Procesa volcados serie de `MobaXterm` (`115200 8N1`), clasifica excepciones, asserts y evidencia WDDM/DWM/audio. |
| `chromium/mdmp.py` & `steam/peaudit.py` | Diagnóstico forense | Analiza minidumps `.dmp` de Chromium/CEF y audita imports estáticos/delay-load contra el árbol compilado. |
| `.github/workflows/nt6-release.yml` | Integración y Releases CI | Construye y publica ISOs Release automatizadas desde GitHub Actions (`e0f2a903053`). |

---

## Resultados Verificados de Suites Clave

| Suite | Resultado | Cobertura |
|---|---|---|
| **WDDM / `dxgkrnl_apitest` (12 suites base)** | **271 / 271 (0 fallos)** | `StartDxgKrnl`, `WddmNvAdapter`, `D3dkmtOpenAdapter`, `VidPn`, `Alloc`, `Sync`, `Sched`, `PresentSurface`, `Compositor`, `Ownership`, `D3dkmtContract`, `StartWddmDod`. |
| **CNG Kernel (`KsecBCrypt`)** | **104 / 104 (0 fallos)** | 12 APIs `BCrypt*` en `ksecdd.sys` + vectores NIST SP800-38A. |
| **IOCP (`GetQueuedCompletionStatusEx`)** | **74 / 74 (0 fallos)** | Semántica completa para SteamCMD y servidores async. |
| **Audio & FFmpeg (`Nt6AudioFfmpeg` / `Nt6AudioWave`)** | **14 / 14 y 8 / 8** | 5 DLLs FFmpeg 8.1.1 LGPL + reproducción PCM/AC97. |
| **Manifiestos v6 (`Nt6AppV6`)** | **12 / 12 (0 fallos)** | Activación de `comctl32` v6 por aplicación. |
| **DWM Hardware (`dwmtest` / `dwmsharetest`)** | **PASS (GT 710 real)** | Cierre formal de Puertas G2, G3 y G4 en hardware físico. |
| **Baseline instalado completo** | **78–98 suites** | Hasta 8,724 pruebas automatizadas (pendiente timeout de `Nt6Ndis6Pnp` y doble carga de `DxgKrnlHandshake` tras `StartDxgKrnl`). |
