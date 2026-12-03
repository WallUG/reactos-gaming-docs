# Construir ReactOS Gaming de Inicio a Fin

Esta guía cubre todo el flujo reproducible desde una máquina limpia (Linux nativo o Windows con WSL2) hasta obtener una imagen `bootcd.iso` de **ReactOS Gaming 1.0.0** (`NT 6.0.6002 SP2`, rama `feat/nt6-integration`), validarla en QEMU y desplegarla en hardware real con captura de logs por puerto serie.

---

## 1. Requisitos del Entorno Anfitrión

| Recurso | Mínimo | Recomendado |
|---|---|---|
| **Sistema operativo anfitrión** | Ubuntu 22.04 / Debian 12 / WSL2 | Linux nativo x86_64 o WSL2 Ubuntu 22.04+ |
| **CPU** | 4 hilos | 8+ hilos (compilación paralela con Ninja) |
| **Memoria RAM** | 8 GB | 16 GB |
| **Espacio libre en disco** | 25 GB | 40+ GB (código + RosBE + `build/` + `ccache` + ISOs) |
| **Herramientas host** | `git`, `python3`, `bison`, `flex`, `wget` | + `ccache`, `qemu-system-x86`, `mtools` |

### Instalar dependencias base en Ubuntu / Debian / WSL2

```bash
sudo apt update
sudo apt install -y \
  build-essential git python3 python3-pip \
  bison flex texinfo zlib1g-dev pkg-config \
  wget curl unzip ccache qemu-system-x86 mtools
```

> **Consejo para WSL2:** mantén tanto el repositorio como el directorio `build/` dentro del sistema de archivos Linux (`~/...`, nunca en `/mnt/c/...`). Compilar en `/mnt/c/` es hasta 10 veces más lento y provoca problemas de permisos y timestamps.

---

## 2. Instalar RosBE (ReactOS Build Environment)

ReactOS Gaming requiere el **toolchain MinGW/GCC de RosBE** y el **CMake personalizado de ReactOS** (`3.17.x-ReactOS`). Usar el `cmake` estándar de la distribución suele fallar durante la configuración con errores de cabeceras como `winnt.h` ausente.

### Opción A (Recomendada): Compilar RosBE-CI (idéntico a GitHub Actions)

Es el método más reproducible porque coincide exactamente con el entorno que usa el workflow `.github/workflows/nt6-release.yml` del repositorio:

```bash
mkdir -p ~/rosbe-setup && cd ~/rosbe-setup
wget https://gist.githubusercontent.com/zefklop/b2d6a0b470c70183e93d5285a03f5899/raw/build_rosbe_ci.sh
chmod +x build_rosbe_ci.sh
./build_rosbe_ci.sh "$HOME/RosBE-CI"
```

Una vez terminado, puedes ejecutar cualquier comando dentro del entorno mediante:

```bash
"$HOME/RosBE-CI/RosBE.sh" . 0 i386
```

### Opción B: Usar RosBE-Unix precompilado

Si ya dispones de una instalación de **RosBE-Unix** en `$HOME/RosBE` (descargable desde [reactos.org/wiki/Build_Environment](https://reactos.org/wiki/Build_Environment)):

```bash
export PATH="$HOME/RosBE/i386/bin:$HOME/RosBE/bin:$PATH"
```

### Verificar el toolchain antes de continuar

```bash
# Comprueba que cmake reporta la variante ReactOS (3.17.x-ReactOS)
"$HOME/RosBE-CI/bin/cmake" --version
# o si usas RosBE-Unix en PATH:
cmake --version

ninja --version
i686-w64-mingw32-gcc --version 2>/dev/null || i686-pc-reactos-gcc --version
```

---

## 3. Clonar el Repositorio

Clona directamente la rama activa **`feat/nt6-integration`**:

```bash
cd ~
git clone -b feat/nt6-integration https://github.com/WallUG/reactos-gaming.git
cd reactos-gaming
```

Si planeas hacer commits locales o contribuir:

```bash
git config user.name "Tu Nombre"
git config user.email "tu-correo@ejemplo.com"
```

---

## 4. Configurar el Build con CMake + Ninja

Crea el directorio de compilación **fuera del árbol fuente** (por ejemplo `~/build-reactos-gaming`). A continuación tienes los tres perfiles principales de configuración.

### Perfil A — Completo para Hardware Real (GT 710 + WDDM NVIDIA + DWM + Audio/Red Realtek)

Este perfil activa la presentación 100% por GPU NVIDIA, el ICD OpenGL `nvoglv32.dll`, el compositor DWM experimental y los drivers Realtek de audio y red NDIS 6.0:

```bash
export PATH="$HOME/RosBE/i386/bin:$HOME/RosBE/bin:$PATH"

"$HOME/RosBE-CI/bin/cmake" -G Ninja \
  -S "$HOME/reactos-gaming" \
  -B "$HOME/build-reactos-gaming" \
  -DCMAKE_TOOLCHAIN_FILE=toolchain-gcc.cmake \
  -DARCH=i386 \
  -DCMAKE_BUILD_TYPE=Release \
  -DDLL_EXPORT_VERSION=0x600 \
  -DNT6_PRODUCT_VERSION=ON \
  -DNT6_NVIDIA_DRIVER=ON \
  -DNT6_REALTEK_HDA=ON \
  -DNT6_REALTEK_NET=ON \
  -DDWM=ON \
  -DDBG=ON \
  -DKDBG=ON \
  -DENABLE_CCACHE=1 \
  -DENABLE_ROSTESTS=1 \
  -DENABLE_ROSAPPS=1
```

### Perfil B — Seguro para QEMU / CI (Sin driver NVIDIA ni DWM)

Idéntico al perfil usado en `.github/workflows/nt6-release.yml`. Ideal para pruebas generales en máquina virtual o máquinas sin GPU NVIDIA:

```bash
"$HOME/RosBE-CI/bin/cmake" -G Ninja \
  -S "$HOME/reactos-gaming" \
  -B "$HOME/build-reactos-qemu" \
  -DCMAKE_TOOLCHAIN_FILE=toolchain-gcc.cmake \
  -DARCH=i386 \
  -DCMAKE_BUILD_TYPE=Release \
  -DDLL_EXPORT_VERSION=0x600 \
  -DNT6_PRODUCT_VERSION=ON \
  -DNT6_NVIDIA_DRIVER=OFF \
  -DNT6_REALTEK_HDA=ON \
  -DNT6_REALTEK_NET=ON \
  -DDWM=OFF \
  -DDBG=ON \
  -DKDBG=ON \
  -DENABLE_CCACHE=1 \
  -DENABLE_ROSTESTS=1 \
  -DENABLE_ROSAPPS=1
```

### Perfil C — Desarrollo y Depuración Profunda (`Debug`)

Usa `-DCMAKE_BUILD_TYPE=Debug` cuando necesites trazas completas, aserciones activas (`ASSERT`) y backtraces detallados en KDBG/WinDbg.

### Referencia Completa de Opciones CMake de ReactOS Gaming

| Opción CMake | Valores | Por defecto | Función real en el árbol |
|---|---|---|---|
| `-DARCH` | `i386`, `amd64` | *(requerido)* | Arquitectura destino. El objetivo validado en hardware real es **`i386`**. |
| `-DCMAKE_TOOLCHAIN_FILE` | `toolchain-gcc.cmake`, `toolchain-msvc.cmake` | — | Toolchain de compilación cruzada. |
| `-DCMAKE_BUILD_TYPE` | `Release`, `Debug`, `RelWithDebInfo` | `Debug` | Nivel de optimización y símbolos. |
| `-DDLL_EXPORT_VERSION` | `0x502`, `0x600`, `0xA00` | `0xA00` | ABI de exports de las DLLs de usuario (`0x600` = Windows Vista / NT 6.0). |
| `-DNT6_PRODUCT_VERSION` | `ON`, `OFF` | `OFF` | Hace que el sistema reporte **Windows NT 6.0.6002 SP2** (requiere `DLL_EXPORT_VERSION >= 0x600`). |
| `-DNT6_CONTRACTS` | `ON`, `OFF` | `OFF` | Activa rutas experimentales adicionales de contratos NT 6.0. |
| `-DNT6_NVIDIA_DRIVER` | `ON`, `OFF` | `ON` | Empaqueta el driver WDDM NVIDIA (`nvlddmkm.sys`, `nvoglv32.dll`) y registra `hivesys-nvlddmkm.inf`. |
| `-DNT6_REALTEK_HDA` | `ON`, `OFF` | `ON` | Incluye el driver Realtek HD Audio (`RTKVHDA.sys`) en la imagen. |
| `-DNT6_REALTEK_NET` | `ON`, `OFF` | `ON` | Incluye el driver de red NDIS 6.0 Realtek (`rtlh86.sys`) y su `.inf`. |
| `-DDWM` | `ON`, `OFF` | `ON` | Compila e integra el Desktop Window Manager experimental (`dwm.exe`, `milcore.dll`, `dxgcompositor`). |
| `-DNT6_CHROME_AUTORUN` | `ON`, `OFF` | `OFF` | Automatiza la instalación y lanzamiento de Google Chrome al completar el setup. |
| `-DDBG` | `ON`, `OFF` | `ON` (Debug) / `OFF` (Release) | **Mantener en `ON` actualmente**: varios módulos dependen de macros de depuración para cabeceras SDK y trazas serie. |
| `-DKDBG` | `ON`, `OFF` | `ON` (Debug) / `OFF` (Release) | Incluye el depurador interactivo del kernel (`kdb:>`) por puerto serie. |
| `-DENABLE_CCACHE` | `1`, `0` | `0` | Acelera drásticamente las recompilaciones incrementales con `ccache`. |
| `-DENABLE_ROSTESTS` | `1`, `0` | `OFF` | Compila los tests oficiales; **obligatorio** si vas a usar `tools/nt6/regtest.py`. |
| `-DENABLE_ROSAPPS` | `1`, `0` | `OFF` | Incluye aplicaciones adicionales de ReactOS. |

---

## 5. Compilar el Sistema y Generar la ISO

### Compilación completa (primera vez)

```bash
ninja -C "$HOME/build-reactos-gaming" bootcd -j"$(nproc)"
```

Al terminar, la imagen instalable estará en:

```text
~/build-reactos-gaming/bootcd.iso
```

> **Regla importante:** genera siempre la ISO mediante el target `bootcd` (o `livecd` / `bootcdregtest`) de Ninja. Nunca reconstruyas la ISO a mano con `xorriso` o `mkisofs`, ya que los hives del registro (`hivesys.inf`, `hivesft.inf`) y los manifiestos se regeneran durante el paso de Ninja.

### Compilación incremental de módulos concretos

Cuando modificas un solo subsistema, compila únicamente el target afectado y regenera la ISO en segundos:

```bash
# Núcleo NT
ninja -C "$HOME/build-reactos-gaming" ntoskrnl -j"$(nproc)"

# Capa WDDM / DxgKrnl + Compositor
ninja -C "$HOME/build-reactos-gaming" dxgkrnl -j"$(nproc)"

# Subsistema gráfico win32k y display driver
ninja -C "$HOME/build-reactos-gaming" win32k wddm_dod -j"$(nproc)"

# DWM y motor milcore
ninja -C "$HOME/build-reactos-gaming" dwm milcore -j"$(nproc)"

# Red NDIS 6.0 y Audio HD
ninja -C "$HOME/build-reactos-gaming" ndis hdaudbus -j"$(nproc)"

# Reempaquetar la ISO actualizada
ninja -C "$HOME/build-reactos-gaming" bootcd -j"$(nproc)"
```

### Otros targets útiles

| Target Ninja | Artefacto generado | Uso |
|---|---|---|
| `bootcd` | `bootcd.iso` | ISO instalable estándar (QEMU y PC real). |
| `livecd` | `livecd.iso` | Imagen LiveCD sin instalación previa en disco. |
| `bootcdregtest` | `bootcdregtest.iso` | Imagen headless preparada para el arnés `regtest.py`. |

---

## 6. Validar la ISO en QEMU (Paso Obligatorio)

Antes de grabar la ISO en un USB o tocar una PC real, ejecuta siempre el **smoke test automatizado** para comprobar que el kernel arranca, llega a sesión gráfica y no introduce regresiones críticas:

```bash
cd "$HOME/reactos-gaming"
python3 tools/nt6/smoke.py \
  --iso "$HOME/build-reactos-gaming/bootcd.iso" \
  --timeout 180
```

### Otras pruebas automatizadas en `tools/nt6/`

```bash
# Arnés completo de regresión (requiere ENABLE_ROSTESTS=1)
python3 tools/nt6/regtest.py \
  --iso "$HOME/build-reactos-gaming/bootcd.iso" \
  --timeout 300

# Prueba de audio HDAudio / WaveRT en QEMU
python3 tools/nt6/audiorun.py --help

# Prueba del shim NDIS 6.0
python3 tools/nt6/ndis6run.py --help

# Banco QEMU con pci-testdev emulando GT 710 + control KDB
python3 tools/nt6/bench-nvidia.py --help
```

### Probar la ISO de forma interactiva en QEMU

```bash
# Crear un disco virtual de 10 GB (solo la primera vez)
qemu-img create -f qcow2 ~/reactos-disk.qcow2 10G

# Arrancar el instalador / sistema con 2 GB RAM, 2 vCPU y log serie en consola
qemu-system-i386 \
  -m 2048 -smp 2 \
  -drive file=~/reactos-disk.qcow2,format=qcow2,if=ide \
  -cdrom "$HOME/build-reactos-gaming/bootcd.iso" \
  -boot order=dc \
  -vga std \
  -device intel-hda -device hda-duplex \
  -netdev user,id=net0 -device e1000,netdev=net0 \
  -serial stdio
```

> Si dispones de KVM en Linux nativo, añade `-enable-kvm` para multiplicar la velocidad de ejecución en QEMU.

---

## 7. Despliegue y Depuración en Hardware Real

### Hardware de referencia validado

- **Placa base:** BIOSTAR H81MHV3 (chipset Intel H81)
- **CPU:** Intel Core i3-4170 (ACPI SMP 4 hilos)
- **GPU:** NVIDIA GeForce GT 710 (`10DE:128B`, driver WDDM 365.19)
- **Audio:** Realtek ALC662 HD Audio (`hdaudbus.sys` + `RTKVHDA.sys`)
- **Red:** Realtek RTL8136/8168 (`rtlh86.sys` sobre NDIS 6.0)

### 1. Grabar la ISO en un medio de arranque

- **En Windows:** usa [Rufus](https://rufus.ie/) seleccionando `bootcd.iso` en **modo de imagen DD** (o graba un CD-R para compatibilidad BIOS Legacy directa).
- **En Linux:** escribe la imagen híbrida o prepara una partición **FAT32 activa (bootable)** para instalación:

```bash
# Precaución: verifica el dispositivo destino con lsblk antes de ejecutar dd
sudo dd if="$HOME/build-reactos-gaming/bootcd.iso" of=/dev/sdX bs=4M status=progress oflag=sync
```

> En el instalador de ReactOS, selecciona **FAT32** (recomendado para máxima estabilidad) o **Btrfs** (experimental) en la partición primaria activa.

### 2. Conectar captura de log por puerto serie (`115200 8N1`)

La compilación con `-DDBG=ON -DKDBG=ON` envía todas las trazas del kernel (`DbgPrint`) y el depurador interactivo `kdb:>` por el puerto serie `COM1` a **115200 baudios, 8 bits de datos, sin paridad, 1 bit de parada (`115200 8N1`)**.

En otra máquina Linux conectada mediante cable Null-Modem / adaptador USB-Serial (`/dev/ttyUSB0`):

```bash
# Capturar sesión completa en archivo y verla en vivo
stty -F /dev/ttyUSB0 115200 cs8 -cstopb -parenb raw -echo
cat /dev/ttyUSB0 | tee ~/hw-session.log
```

Para interacción bidireccional con `kdb:>` (por ejemplo ejecutar `bt`, `regs`, `mod` o `cont` ante un fallo):

```bash
minicom -D /dev/ttyUSB0 -b 115200 -C ~/hw-session.log
```

### 3. Analizar el log de la PC real automáticamente

```bash
# Resumen de arranque, drivers cargados, errores y posibles crashes
python3 tools/nt6/hwlog.py ~/hw-session.log

# Comparar dos sesiones (antes vs después de un cambio)
python3 tools/nt6/compare_sessions.py ~/hw-antes.log ~/hw-despues.log
```

---

## 8. Solución de Problemas Frecuentes

| Síntoma | Causa habitual | Solución |
|---|---|---|
| `winnt.h: No such file or directory` al configurar | Se invocó el `/usr/bin/cmake` de la distro en lugar del de RosBE | Usa explícitamente `"$HOME/RosBE-CI/bin/cmake"` o pon RosBE primero en `$PATH`. |
| Errores de compilación al usar `-DDBG=OFF` | Algunos módulos aún requieren macros de depuración del SDK | Configura siempre con **`-DDBG=ON -DKDBG=ON`**, incluso en `CMAKE_BUILD_TYPE=Release`. |
| Ninja dice `no work to do` tras editar un archivo en WSL2 | Desfase de reloj / `mtime` en WSL2 | Ejecuta `touch <archivo.c>` y vuelve a lanzar `ninja`; verifica el binario con `strings` si tienes dudas. |
| `regtest.py` omite suites en silencio | Faltó `-DENABLE_ROSTESTS=1` al configurar | Reconfigura CMake con `-DENABLE_ROSTESTS=1` y recompila `bootcd`. |
| La compilación inicial tarda demasiado | `ccache` desactivado o pocos hilos | Activa `-DENABLE_CCACHE=1`, instala `ccache` y pasa `-j$(nproc)` a `ninja`. |
| Pantalla negra sin texto en PC real al hacer crash | El depurador `kdb:>` toma el control y silencia la consola de pantalla | Captura siempre el puerto serie `115200 8N1`: el mensaje `*** Fatal System Error` y el prompt `kdb:>` salen por serie. |

---

## Próximos Pasos

- Consulta el [Mapa Interactivo del Sistema](/mapa-sistema) y la [Estructura del Código](/dev/estructura-codigo) para ubicar cada subsistema.
- Revisa el [Arnés de Regresión y CI](/debug/arnes-regresion-vision-general) y la [Depuración Kernel (KDBG / WinDbg / GDB)](/debug/depuracion-kernel-windbg-gdb) antes de abrir un Pull Request.
