# Sistemas de Archivos y Almacenamiento para Gaming (FAT32 + Btrfs)

<StatusBadge status="usable" /> **Avance estimado: 84%** · **Btrfs lectura/escritura listo de serie** (`BOOT_START`, SSE4.2, reporte `"NTFS"` a apps Win32) + **instalador gráfico multi-partición** (`ec4dc1cf25d`, 5 dic 2026)

Esta página documenta los sistemas de archivos soportados en **ReactOS Gaming 1.0.0**, la configuración recomendada para juegos modernos que superan los 4 GiB por archivo y las mejoras pensadas para usuarios no expertos.

---

## Visión General

| Sistema de archivos | Lectura | Escritura | Estado | Notas |
|-------------------|---------|-----------|--------|-------|
| **FAT32** | Sí | Sí | <StatusBadge status="stable" label="Implementado" /> | Sistema de archivos principal recomendado para la partición de sistema (`C:`). Límite máximo de 4 GiB por archivo. |
| **Btrfs** | Sí | Sí | <StatusBadge status="usable" label="Usable (RW)" /> | **Recomendado para particiones de juegos (`D:`) con archivos >4 GiB.** Arranca de serie (`BOOT_START`), usa CRC32C por hardware SSE4.2 y reporta `"NTFS"` a juegos/apps Win32. |
| **NTFS** | Sí | Parcial | <StatusBadge status="experimental" label="Parcial" /> | Lectura funcional; escritura experimental no recomendada en volúmenes complejos con compresión/cifrado. |
| **Ext2/3/4** | Sí | Parcial | <StatusBadge status="beta" label="Implementado" /> | Acceso a volúmenes Linux (sin soporte completo de jornaleo avanzado en escritura). |
| **ISO9660 (CDFS)** | Sí | No | <StatusBadge status="stable" label="Implementado" /> | Lectura de imágenes ISO y medios ópticos CD/DVD. |
| **UDF** | Sí | No | <StatusBadge status="alpha" label="Parcial" /> | Lectura parcial de discos DVD/Blu-ray. |

---

## Configuración Recomendada para Usuarios Finales (`C:` FAT32 + `D:` Btrfs)

Muchos juegos modernos de Steam contienen archivos `.vpk`, `.pak` o paquetes que superan el límite técnico de **4 GiB** de FAT32. En **ReactOS Gaming 1.0.0** ya no se necesitan comandos manuales ni edición de registro para preparar el disco:

1. **Instalador GUI multi-partición (`base/setup/reactos/drivepage.c`, `ec4dc1cf25d`):** durante la instalación gráfica puedes crear y formatear varias particiones con sistemas de archivos distintos en un solo paso (por ejemplo, **`C:` en FAT32** para el sistema operativo rápido y **`D:` en Btrfs** para bibliotecas de Steam y archivos grandes), viendo claramente el formato seleccionado y la partición destino.
2. **Auto-montaje desde el primer arranque (`boot/bootdata/hivesys.inf`, `ec4dc1cf25d`):** el controlador `btrfs.sys` está configurado por defecto con `Start = 0` (`BOOT_START`), de modo que cualquier partición secundaria en Btrfs aparece automáticamente con su letra de unidad (`D:`, `E:`, etc.) incluso cuando el sistema arranca desde `C:` FAT32.
3. **Compatibilidad transparente con juegos e instaladores (`8b6c0762ea3`):** `btrfs.sys` tiene activo `lie_about_fs_type()` en ReactOS: las aplicaciones Win32 normales (como Steam, instaladores o juegos que comprueban explícitamente `"NTFS"`) reciben `"NTFS"`, mientras que el sistema, el instalador, `diskpart`, `format` y el Explorador siguen viendo el tipo real `"Btrfs"`.
4. **Aceleración por hardware SSE4.2 (`95517967475`):** `btrfs.sys` detecta automáticamente en tiempo de ejecución vía `CPUID` si el procesador soporta **SSE4.2** y activa las instrucciones hardware `CRC32C`, evitando el cuello de botella del cálculo de sumas de comprobación por software en lecturas y escrituras grandes.
5. **Estabilidad al crear/formatear volúmenes (`95517967475`):** se añadió la guarda `IopIsValidPhysicalDeviceObject` en `FsRtlNotifyVolumeEvent` (`ntoskrnl/fsrtl/notify.c`), eliminando el pantallazo azul `BugCheck 0xCA (PNP_DETECTED_FATAL_ERROR / INVALID_PDO)` al crear o formatear particiones nuevas.

---

## Implementación por Componente

| Componente | Ruta | Estado | Detalle |
|------------|------|--------|---------|
| **Controlador FAT** | `drivers/filesystems/fastfat/` | Implementado | Soporte completo para FAT12, FAT16 y FAT32, nombres largos (LFN) y arranque nativo. |
| **Controlador Btrfs (WinBtrfs)** | `drivers/filesystems/btrfs/` | Usable (RW) | Lectura/escritura completa, Copy-on-Write, subvolúmenes, `BOOT_START`, SSE4.2 CRC32C y reporte `"NTFS"` selectivo. |
| **Controlador NTFS** | `drivers/filesystems/ntfs/` | Parcial | Lectura de MFT/archivos; escritura experimental sin compresión ni cifrado EFS. |
| **Controlador Ext2/3/4** | `drivers/filesystems/ext2fs/` | Implementado | Acceso a particiones Linux Ext2/Ext3/Ext4. |
| **Controlador CDFS** | `drivers/filesystems/cdfs/` | Implementado | Lectura de sistemas de archivos ISO9660. |
| **Controlador UDF** | `drivers/filesystems/udf/` | Parcial | Lectura de UDF para medios ópticos modernos. |

---

## Características Clave de Btrfs en ReactOS Gaming

| Característica | Estado | Detalle |
|----------------|--------|---------|
| **Lectura y escritura (>4 GiB)** | Implementado | Soporta archivos de varios gigabytes para juegos modernos y descargas de Steam. |
| **CRC32C por hardware (SSE4.2)** | Implementado | Detectado automáticamente por CPUID (`95517967475`) para mejorar rendimiento de disco. |
| **Auto-montaje `BOOT_START`** | Implementado | `Start = 0` por defecto en `hivesys.inf` (`ec4dc1cf25d`), sin pasos manuales en `regedit`. |
| **Compatibilidad `"NTFS"` para apps** | Implementado | `lie_about_fs_type()` reporta `"NTFS"` a apps/juegos Win32 manteniendo `"Btrfs"` para el OS y utilidades (`8b6c0762ea3`). |
| **Copy-on-Write y subvolúmenes** | Implementado | Integrado a través del driver WinBtrfs incluido en el árbol. |
| **Ajuste opcional para bibliotecas de juegos** | Opcional | En `HKLM\SYSTEM\CurrentControlSet\Services\btrfs`, parámetros avanzados como `NoDataCOW` o `NoBarrier` permiten reducir sobrecarga de escritura en discos dedicados a juegos (bajo criterio del usuario). |

---

## Características de FAT32 y NTFS

### FAT32
- Nombres largos de archivo (LFN), clústeres de 4 KB a 32 KB y arranque nativo con FreeLoader.
- Muy rápido y ligero para la unidad del sistema (`C:`), pero limitado por especificación a archivos de máximo **4 GiB - 1 byte**.

### NTFS
- Lectura funcional de MFT, directorios y archivos.
- Escritura básica experimental; **no** soporta compresión NTFS, cifrado EFS ni puntos de reparseo avanzados.

---

## Limitaciones Conocidas

- **NTFS:** la escritura en volúmenes NTFS con compresión, cifrado o características avanzadas puede provocar corrupción; para volúmenes grandes en ReactOS Gaming se recomienda **Btrfs**.
- **Btrfs como unidad raíz:** aunque ReactOS puede instalarse sobre Btrfs, el esquema más rápido y probado hoy es **`C:` en FAT32** (sistema) + **`D:` en Btrfs** (juegos y archivos >4 GiB).
- **Volúmenes dinámicos (LDM):** no soportados actualmente.

---

## Montaje y Acceso

Los sistemas de archivos habilitados en el arranque (`fastfat`, `btrfs`, `ntfs`, `ext2fs`, `cdfs`) se montan automáticamente a través de `mountmgr.sys` y se exponen como letras de unidad (`C:`, `D:`, etc.) en `\DosDevices`.
