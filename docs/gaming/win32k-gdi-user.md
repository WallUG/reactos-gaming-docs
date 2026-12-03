# win32k.sys, GDI, USER y Presentación CDD

<StatusBadge status="beta" /> **Avance estimado: 82%** · **Presentación del escritorio 100% por GPU (ya no híbrida)** vía `SHADOWSURFACE` NVIDIA, recorte alrededor de apps 3D OpenGL, `CddHotplugThread` y `framebuf.dll` 60 Hz

`win32k.sys` actúa como puente central entre las aplicaciones Win32, el escritorio GDI, las syscalls `NtGdiDdDDI*` (`d3dkmt.c`) y el núcleo WDDM (`dxgkrnl.sys`).

---

## Cambios Arquitectónicos Recientes (Nov – Dic 2026)

| Componente | Archivo | Cambio clave verificado |
|---|---|---|
| **Driver CDD + Sombra NVIDIA** | `win32ss/gdi/eng/cdddisp.c` | GDI dibuja en memoria lineal respaldada por una `D3DKMDT_STANDARDALLOCATION_SHADOWSURFACE` real de NVIDIA; `dxgkrnl` la presenta por GPU Blit (0 copias PRAMIN). |
| **Recorte GDI / OpenGL** | `drivers/wddm/dxgkrnl/dxgwvidpn.c`, `dxgwddm.c` | `DxgkIntWvGetShadowClipRects` resta las áreas cliente OpenGL del rectángulo GDI, eliminando el parpadeo sin pausar el escritorio. |
| **Coordenadas Cliente `Present`** | `win32ss/gdi/ntgdi/d3dkmt.c` | `NtGdiDdDDIPresent` convierte `DstRect` y subregiones a coordenadas de pantalla usando `Wnd->rcClient` (cerrando P1 con 442 `Present -> 0x0`). |
| **Hotplug y Cambio de PDEV** | `win32ss/gdi/eng/cdddisp.c`, `ldevobj.c` | `CddHotplugThread` espera `IOCTL_VIDEO_DDI_WAIT_SHADOW_CHANGE`, adjunta la sesión válida vía `KeAttachProcess`, ejecuta `PDEVOBJ_bSwitchMode` y libera la sombra retirada sin UAF; `LDEVOBJ_bUnloadImage` soporta LDEVs internos sin `GdiDriverInfo` y la generación 1 no recrea el PDEV inicial. |
| **Ruta VBE / `framebuf.dll`** | `win32ss/drivers/displays/framebuf/` | Shadow buffer en RAM cacheada + PAT Write-Combining + corrección de tasa de refresco de 1 Hz a 60 Hz (Chrome saltó de 0.05 a 17.5+ FPS en QEMU). |

---

## Pendientes en `win32k`

- Cursor por hardware sobre WDDM para evitar que el cursor por software desaparezca o pise el área cliente de ventanas OpenGL.
- Validación física completa de cambio de conector VGA ↔ HDMI con `PDEVOBJ_bSwitchMode`.
- Integración final del ciclo de vida de ventanas redirigidas al activar DWM en etapas posteriores (G7/G8).
