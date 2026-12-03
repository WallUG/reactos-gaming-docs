import { getStatusMeta } from './subsystems.js'

export const systemMapLayers = [
  {
    id: 'layer-1',
    name: 'Capa 1 — Aplicaciones Modernas, Juegos y Shell (Modo Usuario)',
    modules: [
      {
        id: 'chrome158',
        name: 'Google Chrome 158',
        status: 'usable',
        progress: 88,
        kernel: 'NT 6.x',
        summary: 'Instalador oficial, sandbox completo, 60 Hz, multipestaña SMP, YouTube audio y descargas.',
        link: '/usermode/chrome-steam'
      },
      {
        id: 'steam',
        name: 'SteamCMD / Steam x32',
        status: 'alpha',
        progress: 68,
        kernel: 'NT 6.x',
        summary: 'SteamCMD descarga depots reales (67.8 MB); GUI conecta WebUI (pendiente CEF CHECK).',
        link: '/usermode/chrome-steam'
      },
      {
        id: 'explorer',
        name: 'explorer.exe + rshell + Caelum',
        status: 'stable',
        progress: 85,
        kernel: 'Dual',
        summary: 'Escritorio ReactOS Gaming 1.0.0 con tema Caelum estilo Windows 7 y Menú Inicio.',
        link: '/usermode/shell-explorer'
      },
      {
        id: 'shell32-comdlg32',
        name: 'shell32 + comdlg32 (Vista+)',
        status: 'usable',
        progress: 80,
        kernel: 'NT 6.x',
        summary: 'IFileOperation, IFileOpenDialog y IFileSaveDialog operativos para Chrome y apps modernas.',
        link: '/usermode/shell-explorer'
      },
      {
        id: 'vlc-apps',
        name: 'VLC 3.0.23 / GPU Caps / NvStereo',
        status: 'beta',
        progress: 65,
        kernel: 'NT 6.x',
        summary: 'Apps OpenGL renderizan 3D real en GT 710; VLC reparado vía kernelbase_ros.',
        link: '/dashboard/compatibilidad'
      },
      {
        id: 'rapps',
        name: 'rapps.exe / Runtimes',
        status: 'alpha',
        progress: 45,
        kernel: 'Dual',
        summary: 'Gestor de aplicaciones y soporte progresivo de runtimes modernos (VC++, FFmpeg LGPL).',
        link: '/usermode/rapps'
      }
    ]
  },
  {
    id: 'layer-2',
    name: 'Capa 2 — APIs Win32 NT6–10, DWM y Stack Gráfico / Multimedia',
    modules: [
      {
        id: 'kernel32-kernelbase',
        name: 'kernel32_vista + kernelbase_ros',
        status: 'usable',
        progress: 85,
        kernel: 'NT 6.x',
        summary: '23+ APIs Win8/10, WaitOnAddress, GetQueuedCompletionStatusEx (74/74) y API Sets.',
        link: '/usermode/win32-apis'
      },
      {
        id: 'dwmapi-milcore',
        name: 'dwmapi.dll + milcore (DWM)',
        status: 'experimental',
        progress: 55,
        kernel: 'NT 6.x',
        summary: 'Puertas G2/G3/G4 cerradas en GT 710; superficies compartidas por HWND y escena persistente.',
        link: '/gaming/dwm-compositor'
      },
      {
        id: 'opengl-icd',
        name: 'opengl32 + nvoglv32.dll (ICD)',
        status: 'beta',
        progress: 65,
        kernel: 'NT 6.x',
        summary: 'Renderizado OpenGL 3D hardware en GT 710; Mesa LLVMpipe como fallback selectivo.',
        link: '/gaming/opengl-mesa'
      },
      {
        id: 'directx-vulkan',
        name: 'DirectX (WineD3D) / Vulkan ICD',
        status: 'alpha',
        progress: 42,
        kernel: 'NT 6.x',
        summary: 'WineD3D sin popup modal, 61/77 D3DKMT*, esqueleto Vulkan ICD; falta nvd3dum.dll en WDDM.',
        link: '/gaming/directx-core'
      },
      {
        id: 'wasapi-ffmpeg',
        name: 'mmdevapi (WASAPI) + FFmpeg LGPL',
        status: 'usable',
        progress: 82,
        kernel: 'NT 6.x',
        summary: 'IAudioClient shared-mode (0% dropouts en YouTube) y 5 DLLs FFmpeg 8.1.1 LGPL (14/14).',
        link: '/gaming/audio-multimedia'
      },
      {
        id: 'wevtapi-ncrypt',
        name: 'wevtapi + ncrypt + bcrypt',
        status: 'usable',
        progress: 78,
        kernel: 'NT 6.x',
        summary: '35 exports ETW Vista+, almacenamiento CNG y ECDSA P-256/P-384 real vía mbedtls.',
        link: '/usermode/servicios-red-seguridad'
      }
    ]
  },
  {
    id: 'layer-3',
    name: 'Capa 3 — Subsistemas Base, Runtime NT y Verificación',
    modules: [
      {
        id: 'ntdll-rtl',
        name: 'ntdll + RTL (SRW / CondVar / TP)',
        status: 'usable',
        progress: 86,
        kernel: 'Dual',
        summary: 'SRWLock wait-on-address, CondVar SMP-safe, RtlRegisterWait multiplexado y loader API Sets.',
        link: '/usermode/ntdll-smss-csrss'
      },
      {
        id: 'smss-csrss-lsass',
        name: 'smss / csrss / lsass / combase',
        status: 'usable',
        progress: 82,
        kernel: 'Dual',
        summary: 'KnownDlls corregidos (lz32/rsabase/softpub), combase VT_LPWSTR y seguridad de sesión.',
        link: '/usermode/ntdll-smss-csrss'
      },
      {
        id: 'arnes',
        name: 'Arnés de Regresión & CI (tools/nt6)',
        status: 'stable',
        progress: 92,
        kernel: 'Dual',
        summary: 'smoke, regtest, apprun, audiorun, ndis6run, hwlog, mdmp y GitHub Actions nt6-release.yml.',
        link: '/debug/arnes-regresion-vision-general'
      },
      {
        id: 'ntvdm',
        name: 'ntvdm.exe',
        status: 'alpha',
        progress: 35,
        kernel: 'Dual',
        summary: 'Máquina virtual DOS de 16 bits para software legado.',
        link: '/usermode/ntvdm-winevdm'
      }
    ]
  },
  {
    id: 'layer-4',
    name: 'Capa 4 — Modo Kernel (Dual NT 5.2 / NT 6.0.6002 SP2)',
    modules: [
      {
        id: 'ntoskrnl',
        name: 'ntoskrnl / ntkrnlmp (Mm, Ps, Io, Se, KSE)',
        status: 'beta',
        progress: 85,
        kernel: 'Dual',
        summary: 'PAT WC, temporizadores 1 ms, tokens/Jobs Vista+, KSE versionlie y fixes SMP (0x139/ABA).',
        link: '/kernel/vision-general'
      },
      {
        id: 'smp-hal',
        name: 'ACPI SMP (4 hilos) + halmacpi.dll',
        status: 'beta',
        progress: 88,
        kernel: 'Dual',
        summary: 'Validado en placa física Intel H81 + i3-4170 con IPI freeze, TLB shootdown y DMA 64-bit.',
        link: '/kernel/smp-multinucleo'
      },
      {
        id: 'win32k',
        name: 'win32k.sys (GDI, USER, CDD, D3DKMT)',
        status: 'beta',
        progress: 82,
        kernel: 'Dual',
        summary: 'Sombra GDI vía CDD/NVIDIA, recorte OpenGL, CddHotplugThread y LDEV interno corregido.',
        link: '/gaming/win32k-gdi-user'
      },
      {
        id: 'ksecdd',
        name: 'ksecdd.sys (CNG Kernel)',
        status: 'usable',
        progress: 75,
        kernel: 'NT 6.x',
        summary: '12 exports BCrypt* en modo kernel (104/104 kmtests) que habilitan RTKVHDA.sys.',
        link: '/usermode/servicios-red-seguridad'
      }
    ]
  },
  {
    id: 'layer-5',
    name: 'Capa 5 — Drivers WDDM, Audio, Red, Almacenamiento y Arranque',
    modules: [
      {
        id: 'dxgkrnl-nvidia',
        name: 'dxgkrnl.sys + nvlddmkm.sys 365.19',
        status: 'beta',
        progress: 72,
        kernel: 'NT 6.x',
        summary: 'WDDM 1.3 en GT 710: SHADOWSURFACE GPU Blit, OpenGL Present real, modos dinámicos y 271/271 tests.',
        link: '/gaming/arquitectura-gpu-xddm-wddm'
      },
      {
        id: 'hdaudio-wavert',
        name: 'hdaudbus + portcls WaveRT + RTKVHDA',
        status: 'usable',
        progress: 80,
        kernel: 'Dual',
        summary: 'Audio limpio verificado en hardware real Intel H81 + Realtek ALC662 tras 6 fixes DMA.',
        link: '/gaming/audio-multimedia'
      },
      {
        id: 'ndis6-tcpip',
        name: 'NDIS 6.0 + tcpip + afd + rtlh86',
        status: 'usable',
        progress: 78,
        kernel: 'Dual',
        summary: '35 exports NDIS 6 + puente NDIS 5, e1000n6 DHCP/ping, IPv6 loopback y AfdSuperAccept.',
        link: '/drivers/red-tcpip'
      },
      {
        id: 'storage-fs',
        name: 'AHCI 64-bit / NVMe / FAT32 / Btrfs / NTFS',
        status: 'usable',
        progress: 78,
        kernel: 'Dual',
        summary: 'Almacenamiento SATA AHCI y NVMe funcionales; Btrfs disponible para juegos >4 GiB.',
        link: '/drivers/almacenamiento'
      },
      {
        id: 'usb-stack',
        name: 'USB Stack (UHCI / OHCI / EHCI)',
        status: 'alpha',
        progress: 60,
        kernel: 'Dual',
        summary: 'USB 1.1 y 2.0 funcionales; xHCI (USB 3.0) planificado para v1.2.0.',
        link: '/drivers/pila-usb'
      },
      {
        id: 'freeloader-bootanim',
        name: 'FreeLoader + Animación Gaming RLE4',
        status: 'stable',
        progress: 88,
        kernel: 'Dual',
        summary: 'Arranque BIOS/UEFI con ventilador GPU animado + 16 LEDs POST PCIe sin sobrecosto.',
        link: '/kernel/freeloader-boot'
      }
    ]
  }
]

const allModules = systemMapLayers.flatMap((l) => l.modules)

export const globalStats = {
  totalModules: allModules.length,
  stable: allModules.filter((m) => m.status === 'stable').length,
  usable: allModules.filter((m) => m.status === 'usable').length,
  beta: allModules.filter((m) => m.status === 'beta').length,
  alpha: allModules.filter((m) => m.status === 'alpha').length,
  experimental: allModules.filter((m) => m.status === 'experimental').length,
  globalProgress: Math.round(allModules.reduce((acc, m) => acc + m.progress, 0) / allModules.length),
  dualKernel: 'NT 5.2 + 6.0.6002',
  smp: 'ACPI SMP 4-Core'
}

export const getStatusInfo = (status) => getStatusMeta(status)
