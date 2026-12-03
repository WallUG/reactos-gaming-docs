# Drivers de Red NDIS 6.0 (`ndis6.c`, `e1000n6`, `rtlh86.sys`)

<StatusBadge status="usable" label="NDIS 6 Core · Usable" /> <StatusBadge status="beta" label="Realtek rtlh86 · Beta" />

ReactOS Gaming 1.0.0 implementa una **capa de modelo miniport NDIS 6.0 real** dentro de `drivers/network/ndis/ndis/ndis6.c` (94 KB), permitiendo cargar controladores de red de Windows Vista/7 sobre la pila `tcpip.sys` existente mediante un puente NDIS 6 ↔ NDIS 5.

---

## Capacidades Implementadas en NDIS 6.0

- **35 exports NDIS 6.0 reales** requeridos por controladores Vista/7 como `rtlh86.sys` (`ad29680f587`, 22 nov 2026).
- **Puente NDIS 6 ↔ NDIS 5:** traduce `NET_BUFFER_LIST` / `NET_BUFFER` a paquetes NDIS 5 consumibles por `tcpip.sys` sin reescribir toda la pila de transporte.
- **DMA Scatter-Gather y PnP completo:** `HalCalculateScatterGatherListSize` y `HalBuildMdlFromScatterGatherList` (`1f9c76e1b42`), despacho PnP de `query-remove`, `cancel-remove`, `remove`, `surprise-removal` y `capabilities` (`3b8909320c8`), más serialización atómica SMP de `PendingRequest` y `WorkQueue` (`09ee4dc5b9f`).

---

## Drivers Validados

| Driver | Entorno | Estado | Evidencia |
|---|---|---|---|
| **`e1000n6.sys`** (miniport NDIS 6 de prueba) | QEMU (`ndis6run.py`) | <StatusBadge status="stable" /> | Inicialización completa, asignación DHCP, resolución ARP y **ping 4/4 con 0% de pérdida**. |
| **`rtlh86.sys`** (Realtek RTL8136 / RTL8168 / RTL8111) | QEMU / Placa H81 | <StatusBadge status="beta" /> | Resuelve los 35 exports NDIS 6 y entra a `MiniportInitializeEx`; empaquetado con `NT6_REALTEK_NET`, pendiente validación integral en placa física con `netrtlh86.inf`. |
| **`e1000.sys` / `rtl8139.sys`** (NDIS 5) | QEMU / Real | <StatusBadge status="stable" /> | Operativos para todas las pruebas de Chrome 158, SteamCMD y descargas. |

---

## Pendientes

- Completar la prueba de red de extremo a extremo en hardware físico con `rtlh86.sys`.
- Resolver el timeout de la suite `Nt6Ndis6Pnp` dentro de la corrida completa de 96 suites de `regtest.py`.
- Añadir soporte de interrupciones PCI MSI/MSI-X y controladores Wi-Fi NDIS 6 modernos.
