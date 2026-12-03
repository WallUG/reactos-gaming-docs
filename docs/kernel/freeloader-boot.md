# FreeLoader, Arranque, Marca 1.0.0 y Animación Gaming

<StatusBadge status="stable" /> **Avance estimado: 85%**

El subsistema de arranque e identidad de **ReactOS Gaming 1.0.0** combina compatibilidad BIOS/UEFI, detección multiprocesador ACPI por defecto y una pantalla de arranque animada propia sin impacto medible en el tiempo de inicio.

---

## Identidad ReactOS Gaming 1.0.0 (26 Nov 2026)

- **Versión del núcleo:** elevada de `0.4.17` a **`1.0.0`** (`KERNEL_VERSION_STR "1.0.0-x86-dev"`, commit `b21a6c8364a`), reportando compatibilidad **Windows NT 6.0 Build 6002 SP2**.
- **Marca unificada:** actualización de 645 archivos (incluyendo 194 archivos de idioma) y 873 objetivos `.res` con el nombre visible **ReactOS Gaming**, nuevos logotipos e iconos (`27d81f7b9fd`, `7bbd59daf9f`).

---

## Animación de Arranque Gaming RLE4 (`ntoskrnl/inbv/bootanim.c`)

Implementada en la Etapa 7 (`a71c6161df7`, documentada en `docs/nt6/ETAPA7-ANIMACION-ARRANQUE.md`):
- Gráficos RLE4 propios (`gaming_header.bmp`, `gaming_footer.bmp`) con **ventilador de GPU animado** mediante rotación de paleta cada 80 ms (bajo consumo de CPU).
- **16 LEDs POST PCIe x16** reflejando el progreso real de inicialización del kernel.
- **Cero penalización de arranque:** mediana medida de **23.0 s** frente a **23.5 s** sin animación.

---

## Instalador e ISOs Automatizadas

- **Tipo de equipo x86 predeterminado:** ACPI Multiprocesador (`halmacpi.dll` + `ntkrnlmp.exe`, `3a8f4d15877`).
- **KnownDlls reparados (`b57b9e0d8c8`, 30 nov):** `lz32.dll`, `rsabase.dll` y `softpub.dll` ahora incluyen `IMAGE_FILE_DLL` (`0x2306`), eliminando el crash fatal `0xc000021a` en `smss.exe`.
- **Workflow de publicación:** `.github/workflows/nt6-release.yml` genera ISOs Release limpias; para pruebas físicas con GPU propietaria se compilan variantes con `-DNT6_NVIDIA_DRIVER=ON` (incluyendo `nvlddmkm.sys` + `nvoglv32.dll` + `RTKVHDA.sys` + `rtlh86.sys`).
- **Pendiente conocido:** al finalizar el setup en disco, el reinicio puede detenerse en *"Flushing cache"* debido a `PoStartNextPowerIrp` (`UNIMPLEMENTED`), requiriendo reinicio manual.
