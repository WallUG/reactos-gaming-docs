# ReactOS Gaming — Portal Oficial de Documentación

> Repositorio de documentación pública (VitePress) de **ReactOS Gaming 1.0.0** (`NT 6.0.6002 SP2` · rama `feat/nt6-integration` · `HEAD ec4dc1cf25d`, 5 dic 2026).
>
> - **Sitio publicado:** [wallug.github.io/reactos-gaming-docs](https://wallug.github.io/reactos-gaming-docs/)
> - **Repositorio principal del sistema:** [github.com/WallUG/reactos-gaming](https://github.com/WallUG/reactos-gaming)
> - **Guía de compilación de inicio a fin:** [docs/dev/construir-inicio-a-fin.md](docs/dev/construir-inicio-a-fin.md)

### Hitos recientes listos para usuario final (Dic 2026)

- **Steam 2026 (Cliente GUI x32):** operativo de extremo a extremo en hardware real NVIDIA GT 710 WDDM (login, chat de amigos, tienda, noticias y biblioteca completa a 25–60 FPS sin parches en el binario).
- **WDDM NVIDIA 365.19:** cambio de resolución dinámico en vivo cerrado al 100%, cursor por hardware visible sobre apps 3D, reciclaje de VRAM/apertura e instalación automática de `nvlddmkm.sys` + `nvoglv32.dll` desde `reactos.cab`.
- **Btrfs listo de serie + Instalador GUI multi-partición:** `btrfs.sys` con `BOOT_START`, aceleración CRC32C por hardware SSE4.2, reporte automático `"NTFS"` a juegos/apps Win32, eliminación del `BugCheck 0xCA` y formateo mixto (`C:` FAT32 + `D:` Btrfs para juegos >4 GiB) directo en el instalador gráfico.
- **Usabilidad diaria:** hot-plug USB 2.0 sin bloqueos ni asserts y apagado ACPI en post-orden (hijos antes que padres) sin assert de audio `RTKVHDA.sys` / `HDAudBus.sys`.

---

## Compatibilidad de GPUs NVIDIA (Driver WDDM 365.19 x86)

El desarrollo y la validación física de la pila WDDM (`dxgkrnl.sys` + `cdddisp` + `opengl32` ICD) se realizan sobre el driver propietario **NVIDIA GeForce 365.19 WHQL (32-bit x86, WDDM 1.x — mayo 2016)** (`nvlddmkm.sys` + `nvoglv32.dll`).

> **GPU de referencia validada físicamente:** **Gigabyte NVIDIA GeForce GT 710** (chip **GK208B**, arquitectura **Kepler 2.0**, `PCI\VEN_10DE&DEV_128B&SUBSYS_400A1458&REV_A1`).
> Actualmente `boot/bootdata/hivesys-nvlddmkm.inf` registra automáticamente `PCI\VEN_10DE&DEV_128B`; para probar otros modelos soportados por el driver 365.19 basta añadir su `PCI\VEN_10DE&DEV_XXXX` en `CriticalDeviceDatabase`.

| Familia / Arquitectura | Era | Series y modelos cubiertos por el driver 365.19 | Estado en ReactOS Gaming | Notas técnicas |
|---|---|---|---|---|
| **Kepler 2.0 (GK208B)** | 2014–2016 | **NVIDIA GeForce GT 710** (`10DE:128B` — modelo validado: **Gigabyte `1458:400A`**) | **Validada en HW real** | Escritorio 100% GPU (`SHADOWSURFACE`), OpenGL 3D real (`nvoglv32.dll`), recorte `pSrcSubRects` y cursor por hardware WDDM. |
| **Kepler (GK104 / GK106 / GK107 / GK110 / GK208)** | 2012–2016 | **GeForce 600 / 700 / TITAN:** GT 630/640 (Kepler), GTX 650 / 650 Ti / 650 Ti BOOST, GTX 660 / 660 Ti, GTX 670, GTX 680, GTX 690, GT 720, GT 730 (Kepler), GT 740, GTX 760 / 760 Ti, GTX 770, GTX 780 / 780 Ti, GTX TITAN / TITAN Black / TITAN Z | **Teóricamente compatible** *(sin probar en HW real)* | Mayor probabilidad de compatibilidad directa: comparte motor de display, paginación y formato PTE con la GT 710 (GK208). |
| **Maxwell 1.ª y 2.ª gen. (GM107 / GM200 / GM204 / GM206)** | 2014–2016 | **GeForce 700 (GM107) / 900 / TITAN X:** GTX 745, GTX 750, GTX 750 Ti, GTX 950, GTX 960, GTX 970, GTX 980, GTX 980 Ti, GTX TITAN X (Maxwell) | **Teóricamente compatible por driver** *(sin probar en HW real)* | Incluida en 365.19 x86; requiere añadir Device ID y validar comportamiento de paginación/firmware en HW real. |
| **Fermi (GF100–GF119)** | 2010–2012 | **GeForce 400 / 500 / OEM 600–700:** GT 420 / 430 / 440, GTS 450, GTX 460 / 465 / 470 / 480, GeForce 510, GT 520 / 530 / 545, GTX 550 Ti / 555 / 560 / 560 Ti / 570 / 580 / 590, GeForce 605, GT 610 / 620 / 630 (Fermi), GT 705 / 730 (Fermi) | **Teóricamente compatible por driver** *(sin probar en HW real)* | Soportada oficialmente por 365.19 x86; arquitectura anterior a Kepler, puede requerir ajustes menores en `dxgkrnl`. |
| **Tesla (GeForce 8 / 9 / 100 / 200 / 300)** | 2006–2009 | G80–GT218 (8800, 9800, GT 210/220/240, GTX 260–295, serie 300) | **No soportada por 365.19** | Quedaron en la rama legacy 342.xx (no están en `nvlddmkm.sys` 365.19). Fallback automático a VESA/VBE 32-bit. |
| **Pascal y posteriores (GTX 10 / 16 / RTX 20–40+)** | 2016–actual | GP10x, TU10x, GA10x, AD10x (GTX 1050–1080 Ti, serie 16/20/30/40) | **No soportada por 365.19** | Requieren drivers ≥ 368.xx / WDDM 2.x. Fallback automático a VESA/VBE 32-bit (`vgapnp.sys` + `framebuf.dll`). |

---

## Desarrollo local del sitio (VitePress)

```bash
npm install
npm run docs:dev      # Servidor local con recarga en vivo
npm run docs:build    # Generar sitio estático en docs/.vitepress/dist
```

El despliegue a GitHub Pages se realiza automáticamente desde `.github/workflows/` al hacer push a `main`.
