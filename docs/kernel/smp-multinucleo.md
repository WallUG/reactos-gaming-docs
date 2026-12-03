# Multinúcleo ACPI SMP y Mononúcleo UP

<StatusBadge status="beta" label="ACPI SMP 4-Core · Beta" /> <StatusBadge status="stable" label="Mononúcleo UP · Stable" /> **Avance estimado: 88%**

ReactOS Gaming 1.0.0 ha llevado el soporte **ACPI SMP multinúcleo (`halmacpi.dll` + `ntkrnlmp.exe`)** desde pruebas experimentales en QEMU hasta **ejecución diaria confirmada en hardware físico de 4 hilos (BIOSTAR H81MHV3 + Intel Core i3-4170)**, estableciéndolo como configuración x86 predeterminada del instalador (`3a8f4d15877`).

---

## Hitos Verificados en SMP Real

1. **Arranque completo a escritorio en 4 hilos (`a70ddf906d4`, `1e4ddb26baa`, `875736776d3`):**
   - Corregido el DMA de 64 bits en `storahci`/HAL y el bug de KDBG cargando símbolos a `DISPATCH_LEVEL`.
   - `halmacpi.dll` + `ntkrnlmp.exe` llegan a escritorio completo tras reinicio en placa física H81.
2. **Sincronización entre núcleos (`Mm` / `Ke` / `HAL`):**
   - IPI con freeze, shootdown TLB en `Mm`/`SysPte` (`de94d29acef`), inicialización de PAT Write-Combining en todas las CPUs por IPI (`e19aa81cdd7`) y fix de `CR0.WP` en núcleos secundarios (`2133a8dd25e`).
3. **Estabilidad bajo carga real de Chrome 158 multipestaña (`b2dc3a697df`, `784a8fe7d3b`, `ed5cac302a6`, `6392b8abbb4`):**
   - Eliminación de BSOD `0x139` por reordenamiento GCC `-O2` en `KeEnterGuardedRegion`.
   - Cierre de la carrera ABA en `ntoskrnl/ex/handle.c`.
   - Cierre de la carrera lost-wakeup en `KeyedEvent` / `CondVar` y del assert SMP `Resource->OwnerEntry.OwnerThread == Thread` en `KdpTimeSlipWork` (`ntoskrnl/kd64/kdapi.c`).
   - Serialización atómica de `PendingRequest` / `WorkQueue` en `ndis.sys` y fix de carrera `RefCount` / deadlock en `tcpip.sys` (`e12aef04b2d`).

---

## Pendientes en SMP / HAL

- Soporte de interrupciones PCI **MSI / MSI-X** (actualmente se usan interrupciones por línea).
- Estabilización de apagado/reinicio ACPI limpio (`PoStartNextPowerIrp`).
- Pruebas prolongadas de estrés SMP combinando WDDM NVIDIA + DWM + Chrome + juegos 3D.
