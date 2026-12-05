# Dashboard: Matriz de Compatibilidad

Estado verificado de navegadores modernos, plataformas gaming, benchmarks 3D, juegos y suites del sistema en **ReactOS Gaming 1.0.0** (`feat/nt6-integration`, actualizado al **5 de diciembre de 2026**).

<CompatibilityTable />

---

## Leyenda de Estados

| Estado | Significado |
|---|---|
| <StatusBadge status="stable" /> | Verificado repetidamente con 0 fallos críticos en pruebas automatizadas y/o hardware real. |
| <StatusBadge status="usable" /> | Funcional de principio a fin para uso real (instalación, ejecución, red/audio/entrada/salida). |
| <StatusBadge status="beta" /> | Funcional en hardware real con el objetivo principal logrado, quedando bugs puntuales (ej. teardown). |
| <StatusBadge status="alpha" /> | Avances sustanciales verificados, pero aún bloqueado parcialmente en un componente clave. |
| <StatusBadge status="experimental" /> | En validación inicial o detrás de una bandera opt-in. |

---

## Destacados Verificados (Nov 27 – Dic 5, 2026)

### Google Chrome 158 (`158.0.8127.89`) — <StatusBadge status="usable" />
- Instalación oficial directa con `ChromeStandaloneSetup.exe` (GoogleUpdater 159) sin parches ni `--no-sandbox`.
- Navegación HTTPS real (`example.com`, GitHub, Wikipedia, Google reCAPTCHA, YouTube) con composición a 60 Hz (~17–19 FPS en QEMU, 25–30 FPS en PC real).
- Estabilidad multipestaña verificada en PC real SMP de 4 núcleos tras multiplexar `RtlRegisterWait` (244 → ~48 hilos en Browser) y corregir `CondVar`/`KeyedEvent`.
- Audio de YouTube limpio en ALC662 real y 0.000% dropouts en pruebas WASAPI/WaveRT.
- Descargas reales (`httpbin.org`, `codeload.github.com`, `state=1`, `interrupt_reason=0`) y diálogos nativos de abrir/guardar carpeta (`IFileOperation` + `IFileOpenDialog`/`IFileSaveDialog`).

### GPU Caps Viewer / Tessellation & NvStereoUtilityOGL — <StatusBadge status="beta" />
- **Hito del 1 dic 2026:** tras corregir el orden `OpenAllocation → FillVram` (`grctx=0x40020004`) y la apertura de referencia primary con datos privados (`NVL_PRIV_ALLOCATIONINFO`), ambos programas renderizan OpenGL 3D real en la **NVIDIA GeForce GT 710** física.
- Probados en cualquier orden, simultáneamente con superposición, cambio de z-order, movimiento, redimensionado y pantalla completa (`1,265`, `564`, `545` y `442` `D3DKMTPresent -> 0x0`).
- **Pendiente (P5):** crash de cierre `nvoglv32+0xa0820c` (`0x9c0`) en GPU Caps Viewer y 4 `Render -> 0xc00000e8` (`ST_VA_UPDATE`).

### Steam 2026 GUI (<StatusBadge status="beta" />) y SteamCMD (<StatusBadge status="usable" />)
- **Steam 2026 Cliente GUI (hito 5 dic 2026):** operativo de extremo a extremo en hardware físico **NVIDIA GT 710 WDDM** sin parches en el binario oficial: inicio de sesión, lista y chat de amigos, tienda/portada, noticias y biblioteca completa a **25–60 FPS** (`afd.sys` >8 KB, `WSPDisconnectEx`, ordinales Dark Mode de `uxtheme.dll`, `VadDevicePhysicalMemory` y fallback GDI de swapchain en WineD3D).
- **Soporte para juegos >4 GiB:** totalmente compatible con particiones secundarias **Btrfs (`D:`)** montadas automáticamente al arranque (`BOOT_START`) con CRC32C SSE4.2 y reporte `"NTFS"` a aplicaciones Win32.
- **SteamCMD:** autoactualización de 43.5 MB, conexión WebSocket/TLS 1.2 con Valve, login anónimo y descarga íntegra validada del depot App 1007 (67.8 MB).

### VLC 3.0.23 (<StatusBadge status="usable" />) y Halo Combat Evolved (<StatusBadge status="usable" />)
- **VLC 3.0.23:** crash inicial en `libvlccore.dll` corregido el 27 nov trasladando `WaitOnAddress` a `kernelbase_ros.dll`.
- **Halo CE:** campaña 3D jugable a 30–60 FPS con restauración de resolución en el camino XDDM 353.62; su validación directa sobre el nuevo stack WDDM 365.19 forma parte de la Puerta G6.
