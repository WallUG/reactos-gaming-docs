# DirectX Core y WineD3D

<StatusBadge status="alpha" /> **Avance estimado: 45%** · WineD3D limpio sin popups modales, 61/77 `D3DKMT*` exportados, Halo CE verificado en XDDM y preparación de D3D11 sobre WDDM

---

## Estado Actual de la Pila DirectX

| Componente | Estado | Situación real (Dic 2026) |
|---|---|---|
| **WineD3D (`d3dwine.dll`)** | <StatusBadge status="beta" /> | Eliminado el `MessageBoxW` modal bloqueante *"ReactOS DirectX Needs at least OpenGL 2.0"* (`4f52a87935d`, reemplazado por `WARN`). Validado a 30–60 FPS en Halo CE sobre XDDM. |
| **DirectDraw / D3D8 / D3D9** | <StatusBadge status="beta" /> | Funcional sobre la traducción WineD3D → OpenGL; pendiente probar juegos D3D9 directamente sobre el nuevo ICD OpenGL NVIDIA WDDM (`nvoglv32.dll`) en Puerta G6. |
| **Direct3D 10 / 11 (`d3d11.dll`, `dxgi.dll`)** | <StatusBadge status="alpha" /> | `D3D11CreateDevice` presente (WARP incompleto). `gdi32.dll` exporta **61 de 77** funciones `D3DKMT*`; faltan 25 APIs de sincronización y recursos compartidos D3D11 (monitored fences, keyed mutexes). |
| **UMD Direct3D NVIDIA (`nvd3dum.dll`)** | <StatusBadge status="planned" /> | Aún no integrado ni validado sobre WDDM 365.19 (actualmente el foco en GT 710 es `nvoglv32.dll` + DWM). |
| **Direct3D 12 (`d3d12.dll`)** | <StatusBadge status="planned" /> | Requiere completar primero Vulkan hardware real (`vkd3d-proton`). |

---

## Próximos Pasos (Versión 1.1.0)

1. Validar juegos Direct3D 9 (como Halo CE y GTA San Andreas) usando WineD3D sobre el nuevo `nvoglv32.dll` en la GT 710 física tras cerrar P5.
2. Implementar los 25 exports `D3DKMT*` faltantes para D3D11 (monitored fences, keyed mutexes y shared resources).
3. Integrar y diagnosticar `nvd3dum.dll` (UMD D3D9/D3D11 del paquete NVIDIA 365.19) sobre `dxgkrnl.sys`.
