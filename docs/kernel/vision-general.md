# Visión General del Núcleo (`ntoskrnl` / `ntkrnlmp`)

<StatusBadge status="beta" label="SMP · Beta" /> <StatusBadge status="usable" label="UP · Usable" /> **Avance estimado: 85%**

El núcleo de **ReactOS Gaming 1.0.0** implementa una arquitectura **Dual Kernel NT 5.2 / NT 6.0.6002 SP2** compilada desde `feat/nt6-integration` con `DLL_EXPORT_VERSION=0x600` y `NT6_PRODUCT_VERSION=ON`, soportando tanto mononúcleo (`ntoskrnl.exe`) como **ACPI SMP multinúcleo de 4 hilos (`ntkrnlmp.exe` + `halmacpi.dll`) confirmado en hardware físico**.

---

## Subsistemas del Núcleo y Estado Actual (Dic 2026)

| Subsistema | Directorio | Estado | Avance | Hitos verificados en `feat/nt6-integration` |
|---|---|---|---|---|
| **Kernel Core (`Ke`)** | `ntoskrnl/ke/` | <StatusBadge status="beta" /> | **88%** | ACPI SMP 4 hilos, grupos de procesadores, DPCs dirigidos, PAT Write-Combining por IPI (`KiInitializePAT`), temporizadores de 1 ms (`ExSetTimerResolution`), fix BSOD `0x139` en `KeEnterGuardedRegion`. |
| **Executive (`Ex`)** | `ntoskrnl/ex/` | <StatusBadge status="usable" /> | **85%** | Fix de carrera ABA en tabla de handles (`784a8fe7d3b`), fix de lost-wakeup en `KeyedEvent` (`ed5cac302a6`), `ProcessHandleTable`, soporte de tiempo de alta precisión. |
| **Memory Manager (`Mm`)** | `ntoskrnl/mm/ARM3/` | <StatusBadge status="beta" /> | **82%** | Shootdown TLB por IPI, MDLs hasta 2 GB, `MmWriteCombined` para aperturas WDDM `SYS_NCOH`, `MmNonCached` para DMA HDAudio, fix assert en `MiQueryAddressState`. |
| **I/O & PnP (`Io`)** | `ntoskrnl/io/` | <StatusBadge status="usable" /> | **84%** | Propiedades `DEVPKEY_*` en kernel/usuario, `NtCancelIoFileEx`, `IoInitializeWorkItem` / `IoQueueWorkItemEx` con ABI exacta para WDDM, DMA AHCI 64-bit. |
| **Security & Process (`Se` / `Ps`)** | `ntoskrnl/se/`, `ps/` | <StatusBadge status="usable" /> | **85%** | Niveles de integridad de tokens Vista+, `TokenElevation`, atributos de seguridad, restricciones de Job UI (sandbox real de Chrome 158), `PROCESS_QUERY_LIMITED_INFORMATION`, `NtCompareObjects`. |
| **Kernel Shim Engine (`KSE`)** | `ntoskrnl/kse/` | <StatusBadge status="stable" /> | **90%** | Shim `versionlie` por módulo llamante protegiendo drivers Vista/7 propietarios (`nvlddmkm.sys`, `RTKVHDA.sys`). |
| **Kernel CNG (`ksecdd.sys`)** | `drivers/crypto/ksecdd/` | <StatusBadge status="usable" /> | **75%** | 12 exports `BCrypt*` (AES/RSA/RNG vía `mbedtls`), **104/104 kmtests en verde**, habilitando `RTKVHDA.sys`. |
| **Power Manager (`Po`)** | `ntoskrnl/po/` | <StatusBadge status="alpha" /> | **55%** | Gestión básica activa; pendiente implementar `PoStartNextPowerIrp` para apagado/reinicio ACPI limpio al finalizar el instalador. |

---

## Correcciones Críticas Recientes (Nov 24 – Dic 2, 2026)

- **KDBG SMP a `DISPATCH_LEVEL` (`875736776d3`):** causa raíz del fallo de arranque SMP en placa física H81, eliminada.
- **`CR0.WP=0` en CPUs secundarias (`2133a8dd25e`):** habilita escritura segura de páginas protegidas en todos los núcleos.
- **BSOD `0x139` bajo GCC `-O2` (`b2dc3a697df`):** barreras de compilador en `KeEnterGuardedRegion`/`KeLeaveGuardedRegion`.
- **Carrera ABA en tabla de handles (`784a8fe7d3b`):** estabilidad sostenida bajo carga pesada de Chrome 158.
- **Assert SMP en `KdpTimeSlipWork` (`6392b8abbb4`):** comprobación del valor booleano de `ExAcquireTimeRefreshLock(FALSE)` antes de liberar el recurso.
