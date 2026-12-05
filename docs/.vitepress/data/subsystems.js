export const statusMeta = {
  stable: {
    label: 'Stable',
    shortLabel: 'Estable',
    class: 'badge-stable',
    dot: 'dot-stable',
    color: '#22c55e',
    description: 'Verificado de forma consistente en pruebas automatizadas y/o hardware real sin bloqueos críticos.'
  },
  usable: {
    label: 'Usable',
    shortLabel: 'Usable',
    class: 'badge-usable',
    dot: 'dot-usable',
    color: '#10b981',
    description: 'Funcional para uso diario o pruebas reales completas; pueden quedar optimizaciones o bordes menores.'
  },
  beta: {
    label: 'Beta',
    shortLabel: 'Beta',
    class: 'badge-beta',
    dot: 'dot-beta',
    color: '#38bdf8',
    description: 'Ruta principal operativa y validada en hardware real, con estabilización o fallos puntuales en cierre.'
  },
  alpha: {
    label: 'Alpha',
    shortLabel: 'Alpha',
    class: 'badge-alpha',
    dot: 'dot-alpha',
    color: '#f59e0b',
    description: 'Hitos técnicos ya demostrados, pero con funcionalidad parcial o bloqueos activos en componentes secundarios.'
  },
  experimental: {
    label: 'Experimental',
    shortLabel: 'Experimental',
    class: 'badge-experimental',
    dot: 'dot-experimental',
    color: '#a855f7',
    description: 'Implementación real opt-in detrás de bandera/fallback; desactivada por defecto hasta completar puertas de aceptación.'
  },
  wip: {
    label: 'En Progreso',
    shortLabel: 'WIP',
    class: 'badge-wip',
    dot: 'dot-wip',
    color: '#3b82f6',
    description: 'Desarrollo activo en curso en la rama feat/nt6-integration.'
  },
  planned: {
    label: 'Planeado',
    shortLabel: 'Planeado',
    class: 'badge-planned',
    dot: 'dot-planned',
    color: '#64748b',
    description: 'Planificado en hoja de ruta para etapas posteriores.'
  },
  blocked: {
    label: 'Bloqueado',
    shortLabel: 'Bloqueado',
    class: 'badge-blocked',
    dot: 'dot-blocked',
    color: '#ef4444',
    description: 'Detenido por una dependencia o defecto raíz en diagnóstico.'
  }
}

export const getStatusMeta = (status) => {
  return statusMeta[status] || statusMeta.wip
}

export const repoSnapshot = {
  version: '1.0.0',
  ntVersion: 'NT 6.0.6002 SP2 (Dual NT 5.2 / NT 6.x)',
  branch: 'feat/nt6-integration',
  headCommit: 'ec4dc1cf25d',
  headDate: '5 dic 2026',
  startDate: '20 oct 2026',
  totalCommits: 794,
  filesChanged: 1490,
  insertions: 123389,
  deletions: 8774,
  activeDays: 47,
  commitsByMonth: [
    { month: 'Oct 2026', count: 158 },
    { month: 'Nov 2026', count: 557 },
    { month: 'Dic 2026 (1–5)', count: 79 }
  ]
}

export const subsystems = [
  {
    id: 'kernel-smp',
    name: 'Núcleo (ntoskrnl) & ACPI SMP / HAL',
    shortName: 'Kernel & SMP',
    status: 'beta',
    progress: 88,
    category: 'kernel',
    kernel: 'Dual (NT 5.2 / 6.0)',
    modules: ['ntoskrnl/ke/', 'ntoskrnl/ex/', 'ntoskrnl/mm/ARM3/', 'ntoskrnl/io/', 'ntoskrnl/po/', 'ntoskrnl/fsrtl/', 'hal/halx86/apic/'],
    description: 'Dual Kernel NT 5.2/6.0.6002, ACPI SMP 4 hilos en PC real, apagado PnP bottom-up, PAT WC, memoria física VAD y seguridad Vista+.',
    workingNow: [
      'Arranque ACPI SMP de 4 núcleos/hilos (halmacpi.dll + ntkrnlmp.exe) confirmado hasta escritorio completo en placa real H81',
      'Apagado ACPI en post-orden (hijos antes que padres en ntoskrnl/po/power.c), eliminando el assert de RTKVHDA.sys sobre HDAudBus.sys',
      'Manejo O(1) de VadDevicePhysicalMemory (consultas/fallos), MmDeleteProcessAddressSpace seguro en regiones críticas y guarda IopIsValidPhysicalDeviceObject en FsRtlNotifyVolumeEvent (fin del BugCheck 0xCA)',
      'PAT Write-Combining sincronizado por IPI, temporizadores de 1 ms, DMA AHCI 64-bit, hot-plug USB sin deadlocks ni asserts y seguridad de tokens/Jobs Vista+'
    ],
    recentChanges: [
      'Guarda IopIsValidPhysicalDeviceObject en FsRtlNotifyVolumeEvent eliminando BugCheck 0xCA al crear/formatear particiones (5 dic, 95517967475)',
      'Apagado PnP bottom-up en ntoskrnl/po/power.c, VadDevicePhysicalMemory y teardown seguro en regiones críticas (5 dic, 91133a20e56, 96f4a89db9e, 3392c5830d6)',
      'Fixes de carreras SMP en KeQueryBasePriorityThread/KeUnstackDetachProcess y propagación DNF_DEVICE_GONE en hot-plug USB (3–4 dic, add1e86cfa8, eaffc34d91c)'
    ],
    activeWork: 'Soporte MSI/MSI-X en PCI, clases pendientes de información de memoria/prioridad de página y validación extendida de ciclos completos de apagado/reinicio.',
    link: '/kernel/vision-general'
  },
  {
    id: 'wddm-nvidia',
    name: 'WDDM (dxgkrnl.sys) & Miniport NVIDIA 365.19',
    shortName: 'WDDM & NVIDIA',
    status: 'beta',
    progress: 80,
    category: 'gpu',
    kernel: 'NT 6.x',
    modules: ['drivers/wddm/dxgkrnl/', 'win32ss/gdi/ntgdi/d3dkmt.c', 'win32ss/gdi/eng/cdddisp.c', 'boot/bootdata/livecd/nvlddmkm.sys'],
    description: 'Escritorio 100% GPU, cambio de resolución en vivo 100% funcional, cursor hardware WDDM, reciclaje de VRAM y OpenGL 3D real en GT 710.',
    workingNow: [
      'Cambio dinámico de resolución en vivo cerrado al 100% en GT 710 real: enumeración de modos reales, orden global de locks, drenaje de fences, rollback real LastGood y ciclo de vida por PDEV sin use-after-free',
      'Presentación del escritorio totalmente por GPU NVIDIA (SHADOWSURFACE Blit, 0 copias PRAMIN) + cursor por hardware WDDM (DxgkDdiSetPointerShape/Position) visible sobre ventanas 3D',
      'Asignadores de VRAM/apertura con reciclaje y coalescing de rangos, apertura/Lock respaldados por MDL y empaquetado automático de nvlddmkm.sys + nvoglv32.dll en reactos.cab',
      'Recorte exacto pSrcSubRects e invalidación al ocultar/cerrar apps 3D; 271/271 pruebas WDDM en verde'
    ],
    recentChanges: [
      'Cierre definitivo de concurrencia, rollback LastGood, seguridad de cursor a >DISPATCH_LEVEL y ownership en cambio de resolución WDDM (5 dic, 2815f859d76)',
      'Reciclaje/coalescing de rangos VRAM/apertura, respaldo MDL en apertura/Lock y serialización de modeset + ciclo de vida por PDEV en cdddisp (4–5 dic, 8dfa52a7dcf, ad1bfb68964, d69133d0ec5, e56cf096e12)',
      'Cursor hardware WDDM, recorte pSrcSubRects e inclusión automática de drivers NVIDIA en reactos.cab para instalación directa en disco (3 dic, 180e971338b, 6d956e892de, 0b680d992b7)'
    ],
    activeWork: 'Fase P5 (cerrar teardown 0x9c0 y ST_VA_UPDATE 0xc00000e8), prueba física VGA↔HDMI de hotplug en caliente y sincronización VSync / watchdog TDR.',
    link: '/gaming/arquitectura-gpu-xddm-wddm'
  },
  {
    id: 'dwm-compositor',
    name: 'DWM & Compositor de Escritorio (milcore / dwmapi)',
    shortName: 'DWM & Compositor',
    status: 'experimental',
    progress: 58,
    category: 'dwm',
    kernel: 'NT 6.x',
    modules: ['win32ss/dwm/milcore/core/compositor/', 'dll/win32/dwmapi/', 'drivers/wddm/dxgkrnl/dxgcompositor.c'],
    description: 'Puertas G2, G3 y G4 cerradas en GT 710 real: superficies compartidas por HWND, escena NT 6.1 reducida y arbitraje de scanout.',
    workingNow: [
      'Puerta G2 cerrada (1 dic): composición VRAM → STAGINGSURFACE → compositor → primary con dos apps OpenGL, clipping, z-order y pantalla completa',
      'Puerta G3 cerrada (2 dic): superficies compartidas reales por HWND (DwmpDxGet/UpdateWindowSharedSurface con ABI ret 0x20/0x18), concurrencia, resize y muerte anormal',
      'Puerta G4 cerrada (2 dic): DWM experimental con OFF predeterminado (dwmtest --on) y fallback probado OFF→ON→OFF y ON→fallo→OFF en GT 710',
      'Escena persistente NT 6.1 reducida con z-order + HRGN clipping, apertura por PID, separación de timer/handover y arbitraje de scanout'
    ],
    recentChanges: [
      'Construcción de escena NT 6.1 reducida y separación de timer/handover con correlación de transiciones (3–4 dic, ad5f6489e46, c40482306b3, 99eee08ef1a)',
      'Arbitraje de scanout DWM y apertura de superficies por process ID (3 dic, 9f541bc917d, bff43aa64f9)',
      'Composición de escena persistente combinando escritorio GDI real + ventanas OpenGL en z-order (2–3 dic, e7e89aa7615)'
    ],
    activeWork: 'Validación visual extendida en GT 710 de la escena NT 6.1, avance hacia G6 (apps) y P7/G7 (composición 100% GPU sin copia CPU por frame).',
    link: '/gaming/dwm-compositor'
  },
  {
    id: 'opengl-dx-vk',
    name: 'OpenGL ICD (nvoglv32), DXGI/D3D11, WineD3D & Vulkan',
    shortName: 'OpenGL / DX / Vk',
    status: 'beta',
    progress: 58,
    category: 'gpu',
    kernel: 'NT 6.x',
    modules: ['dll/opengl/opengl32/', 'boot/bootdata/livecd/nvoglv32.dll', 'dll/directx/wine/', 'dll/vulkan/wddm_icd/'],
    description: 'OpenGL 3D hardware (nvoglv32.dll) en GT 710 + mejoras DXGI/D3D11/WineD3D (SwapChain2/3, fallback GDI, versión 31.0.x.x) que habilitan Steam/ANGLE.',
    workingNow: [
      'Programas 3D abren y presentan directamente por OpenGL hardware (nvoglv32.dll) en GT 710 real con recorte pSrcSubRects y cursor hardware',
      'DXGI/D3D11/WineD3D ampliado: SwapChain2/3, CheckFormatSupport, FeatureSupport, recursos compartidos, B8G8R8A8_SRGB/R8G8B8A8 y fallback de presentación GDI para swapchains (desbloqueando CEF/Steam)',
      'WineD3D reporta versión de driver WDDM moderna (31.0.x.x) en NT 6+ para evitar la blocklist GPU de Chromium/ANGLE',
      'Mesa LLVMpipe como respaldo selectivo, 61/77 funciones D3DKMT* exportadas y esqueleto ICD Vulkan en dll/vulkan/wddm_icd/'
    ],
    recentChanges: [
      'Fallback de presentación GDI en swapchain WineD3D + formatos B8G8R8A8_SRGB/R8G8B8A8 y eliminación de spam serial en glsl_shader.c (5 dic, defdd9a9626, 9ceb7185f80)',
      'Reporte de versión de driver WDDM moderna (31.0.x.x) y fallbacks DescribePixelFormat/VSync para ANGLE/EGL (4–5 dic, 10e098bc4b5, 2d8bbc9bd12)',
      'SwapChain2/3, CheckFormatSupport, FeatureSupport y recursos compartidos en DXGI/D3D11/WineD3D (3 dic, 892613f8f10)'
    ],
    activeWork: 'Cerrar crash de teardown nvoglv32+0xa0820c (0x9c0) y Render 0xc00000e8 (ST_VA_UPDATE), completar los 25 exports D3DKMT* de D3D11 e integrar nvd3dum.dll sobre WDDM.',
    link: '/gaming/opengl-mesa'
  },
  {
    id: 'audio-hda',
    name: 'Audio (HDAudio, WaveRT, WASAPI, FFmpeg LGPL)',
    shortName: 'Audio & WASAPI',
    status: 'usable',
    progress: 82,
    category: 'audio',
    kernel: 'Dual',
    modules: ['drivers/wdm/audio/hdaudbus/', 'drivers/wdm/audio/backpln/portcls/', 'dll/win32/mmdevapi/', 'sdk/lib/drivers/sound/mmixer/'],
    description: 'Audio limpio confirmado en PC real (Intel H81 + Realtek ALC662), apagado PnP limpio sin assert HDAudBus, WASAPI sin cortes y FFmpeg 8.1.1 LGPL.',
    workingNow: [
      'RTKVHDA.sys arranca sin Código 10 en Realtek ALC662, reproduce audio del sistema y Chrome/YouTube limpio y se apaga en orden correcto (hijo antes que HDAudBus.sys)',
      'CPortPinWaveRT completo en portcls.sys y 6 fixes de coherencia DMA Intel HDA (No-Snoop, MmNonCached, SD_LPIBA, BlockAlign, clflush)',
      'WASAPI shared-mode (IAudioClient + IMMDeviceEnumerator) sobre waveOut: 36.41 s continuos con 0.000% dropouts en Web Audio + Canvas',
      'FFmpeg 8.1.1 LGPL reproducible (5 DLLs, Nt6AudioFfmpeg 14/14) y AC97 verificado (Nt6AudioWave 8/8)'
    ],
    recentChanges: [
      'Recorrido PnP bottom-up en ntoskrnl/po/power.c resolviendo el assert de apagado entre RTKVHDA.sys y HDAudBus.sys (5 dic, 91133a20e56)',
      'Corrección de 6 bugs de coherencia DMA Intel H81/ALC662 que eliminaron toda distorsión en hardware real (28 nov, af4896d0fda)'
    ],
    activeWork: 'Driver de función genérico open-source hdaudio.sys para codecs no Realtek (incluido QEMU intel-hda), corrección de msacm32 detach en dsound_winetest y WASAPI modo exclusivo.',
    link: '/gaming/audio-multimedia'
  },
  {
    id: 'network-ndis6',
    name: 'Red (NDIS 6.0, TCP/IP, AFD, Winsock, Realtek)',
    shortName: 'Red & NDIS 6',
    status: 'usable',
    progress: 82,
    category: 'network',
    kernel: 'Dual',
    modules: ['drivers/network/ndis/ndis/ndis6.c', 'drivers/network/tcpip/', 'drivers/network/afd/', 'dll/win32/msafd/', 'dll/win32/ws2_32/'],
    description: 'NDIS 6.0 (35 exports), TLS 1.2 moderno, fragmentación AFD >8 KB, WSPDisconnectEx, loopback IPv6 y estabilidad para Steam/Chrome.',
    workingNow: [
      'Capa miniport NDIS 6.0 completa (94 KB, 35 exports) validada con e1000n6.sys (DHCP, ARP, ping 4/4 con 0% pérdida) y carga de rtlh86.sys',
      'Fragmentación de envíos stream >8 KB en afd.sys y WSPDisconnectEx real en msafd.dll sobre IOCTL_AFD_DISCONNECT (desbloqueando Steam WebUI/CEF y descargas)',
      'Internet completo con Schannel TLS 1.2 (AES-GCM + ECDHE + CAs modernas) verificado contra GitHub, Google y servidores de Valve',
      'Emulación de loopback IPv6 sobre IPv4 (::1 ↔ 127.0.0.1), SIO_KEEPALIVE_VALS, SO_UPDATE_ACCEPT_CONTEXT y AfdSuperAccept corregido'
    ],
    recentChanges: [
      'Fragmentación de envíos stream >8 KB en afd.sys y WSPDisconnectEx en msafd.dll desbloqueando el cliente Steam GUI (5 dic, defdd9a9626, 96f4a89db9e)',
      'Emulación AF_INET6 loopback, SIO_KEEPALIVE_VALS y fix de máscara de acceso en AfdSuperAccept para Steam WebUI (28 nov)'
    ],
    activeWork: 'Validación extendida de rtlh86.sys en placa física, resolución de timeout en Nt6Ndis6Pnp, investigación de cuelgue ocasional en LibTCPClose y soporte IPv6 nativo.',
    link: '/drivers/red-tcpip'
  },
  {
    id: 'win32-nt6-apis',
    name: 'APIs Win32 NT 6.0–10.0, API Sets & Sandbox',
    shortName: 'Win32 NT6–10',
    status: 'usable',
    progress: 85,
    category: 'usermode',
    kernel: 'NT 6.x',
    modules: ['dll/win32/kernel32/kernel32_vista/', 'dll/win32/kernelbase/', 'dll/win32/uxtheme/', 'dll/win32/shell32/CFileOperation.cpp', 'dll/win32/comdlg32/itemdlg_ros.c'],
    description: 'Cobertura superior al 96% de imports de Chrome 158 y Steam 2026: SRWLock, Threadpool multiplexado, ordinales Dark Mode Win10, IFileOperation y File Dialogs Vista+.',
    workingNow: [
      '23+ imports estáticos Win8/10 + ordinales Dark Mode de Windows 10 en uxtheme.dll (104 y 132–139) requeridos por Chromium/Steam',
      'Nuevas DLLs: wevtapi.dll (35 exports Evt*) y ncrypt.dll; ECDSA P-256/P-384 real vía mbedtls en bcrypt.dll',
      'IFileOperation (CLSID_FileOperation) y diálogos nativos Vista+ IFileOpenDialog / IFileSaveDialog / IFileDialog2 operativos en Chrome y apps modernas',
      'RtlRegisterWait multiplexado (63 handles/hilo), SRWLock wait-on-address, WindowFromDC(GetDC(NULL)), fix DirectShow devenum/quartz y API Sets'
    ],
    recentChanges: [
      'Ordinales Win10 Dark Mode (104 y 132–139) en uxtheme.dll y eliminación de spam serial en rutas calientes de win32k (5 dic, defdd9a9626, 9ceb7185f80)',
      'WindowFromDC para DC de pantalla (GetDC(NULL)) y fix samDesired=0 en DirectShow devenum/quartz (4 dic, 45d719f6c17, f75bd783f2f)',
      'Implementación de CFileOperation y Common Item Dialogs Vista+ para descargas y selectores de carpetas (28 nov, df6247549da)'
    ],
    activeWork: 'Atributos extendidos en CreateProcess (EXTENDED_STARTUPINFO_PRESENT), AppContainerRegisterSid, RtlFlsAlloc en ntdll y taskschd.dll (Task Scheduler 2.0).',
    link: '/usermode/win32-apis'
  },
  {
    id: 'ksecdd-cng',
    name: 'Criptografía Kernel (ksecdd.sys CNG)',
    shortName: 'CNG Kernel',
    status: 'usable',
    progress: 75,
    category: 'kernel',
    kernel: 'NT 6.x',
    modules: ['drivers/crypto/ksecdd/', 'modules/rostests/kmtests/ksecdd/'],
    description: '12 exports BCrypt* reales en modo kernel respaldados por mbedtls (AES, RSA, CTR-DRBG); 104/104 pruebas en verde.',
    workingNow: [
      '12 funciones kernel BCrypt* (AES ECB/CBC + PKCS#7, RSA keygen/OAEP/PKCS#1, RNG CTR-DRBG) verificadas contra vectores NIST SP800-38A',
      'Suite kmtest KsecBCrypt pasando 104/104 (0 fallos) y auditada en revisión independiente de seguridad',
      'Habilita la carga y operación real del driver propietario de audio RTKVHDA.sys'
    ],
    recentChanges: [
      'Corrección de los 12 hallazgos de auditoría de seguridad/memoria en ksecdd/bcrypt.c (22 nov, 66f0d876240)'
    ],
    activeWork: 'Extensión futura a AES-GCM/CCM, hashes/HMAC y firmas ECC/RSA en kernel conforme lo requieran nuevos drivers.',
    link: '/usermode/servicios-red-seguridad'
  },
  {
    id: 'chrome-158',
    name: 'Google Chrome 158 (Navegador Moderno)',
    shortName: 'Chrome 158',
    status: 'usable',
    progress: 88,
    category: 'apps',
    kernel: 'NT 6.x',
    modules: ['docs/nt6/CHROMIUM-NT6.md', 'tools/nt6/chromium/', 'dll/win32/shell32/', 'dll/win32/comdlg32/'],
    description: 'Instalador oficial sin hacks, navegación HTTPS con sandbox activo, multipestaña estable en 4 núcleos, audio YouTube y descargas.',
    workingNow: [
      'ChromeStandaloneSetup.exe (GoogleUpdater 159 + Chrome 158.0.8127.89) se instala silenciosamente y navega HTTPS (example.com, GitHub, Wikipedia, YouTube)',
      'Sandbox de Chromium 100% activo sin --no-sandbox; composición por software fluida a 60 Hz (~17–19 FPS en QEMU, 25–30 FPS en PC real)',
      'Estabilidad multipestaña confirmada en PC real SMP de 4 núcleos y reproducción de YouTube con audio limpio (0% cortes)',
      'Descargas reales (httpbin, GitHub) completando con state=1 y diálogos nativos de guardar/abrir archivos funcionales'
    ],
    recentChanges: [
      'Descargas reales y diálogos de explorador reparados vía IFileOperation y itemdlg_ros.c (28 nov)',
      'Eliminación de congelamientos "La página no responde" en multipestaña SMP (28 nov)',
      'Verificación de extremo a extremo en bootcd.iso Release sin intervención (27 nov)'
    ],
    activeWork: 'Habilitar y validar aceleración GPU hardware (ANGLE/WDDM) sobre GT 710 tras cerrar P5/G5 y depurar cuelgue esporádico de LibTCPClose en crashpad.',
    link: '/usermode/chrome-steam'
  },
  {
    id: 'steam-platform',
    name: 'Steam 2026 (Cliente GUI x32 & SteamCMD)',
    shortName: 'Steam 2026',
    status: 'beta',
    progress: 85,
    category: 'apps',
    kernel: 'NT 6.x',
    modules: ['drivers/network/afd/', 'dll/win32/msafd/', 'dll/win32/uxtheme/', 'dll/directx/wine/wined3d/', 'drivers/filesystems/btrfs/'],
    description: 'Cliente Steam 2026 GUI funcionando de extremo a extremo en GT 710 real (login, chat, tienda, noticias y biblioteca a 25–60 FPS) + SteamCMD usable.',
    workingNow: [
      'Cliente Steam 2026 GUI operativo en hardware físico (GT 710 WDDM): inicio de sesión, lista y chat de amigos, portada/tienda, noticias y biblioteca completa de juegos',
      'Interfaz CEF fluida (25–60 FPS) tras corregir envíos stream >8 KB en afd.sys, WSPDisconnectEx, ordinales Dark Mode en uxtheme, VadDevicePhysicalMemory y fallback GDI de swapchain en WineD3D',
      'Listo para descargar bibliotecas de juegos >4 GiB en particiones secundarias Btrfs (D:) con reporte automático "NTFS" a aplicaciones Win32 y CRC32C por hardware SSE4.2',
      'SteamCMD se autoactualiza (43.5 MB), conecta TLS 1.2 + WebSocket con Valve y descarga/valida depots reales (67.8 MB)'
    ],
    recentChanges: [
      'HITO MAYOR (5 dic): Steam 2026 GUI completo (login, chat, tienda, noticias y biblioteca) validado en hardware real GT 710 (defdd9a9626, 96f4a89db9e, 3392c5830d6, 9ceb7185f80)',
      'Btrfs habilitado con SSE4.2, BOOT_START y reporte NTFS para alojar juegos modernos de Steam >4 GiB en D: (5 dic, 95517967475, 8b6c0762ea3, ec4dc1cf25d)'
    ],
    activeWork: 'Validación de descargas grandes y lanzamiento de juegos reales desde la biblioteca de Steam (ej. Left 4 Dead 2 en partición Btrfs D:) y aceleración GPU completa de CEF.',
    link: '/usermode/chrome-steam'
  },
  {
    id: 'games-apps',
    name: 'Juegos & Apps 3D / Multimedia (VLC, Halo, GPU Caps)',
    shortName: 'Juegos & Apps',
    status: 'alpha',
    progress: 52,
    category: 'apps',
    kernel: 'Dual',
    modules: ['dll/opengl/', 'dll/directx/wine/', 'dll/win32/kernelbase/'],
    description: 'GPU Caps Viewer y NvStereoUtilityOGL renderizan 3D real en GT 710 WDDM; VLC 3.0.23 reparado; Halo CE jugable a 60 FPS en XDDM; pruebas de juegos Steam en curso.',
    workingNow: [
      'GPU Caps Viewer / Tessellation y NvStereoUtilityOGL renderizan y presentan 3D por hardware sobre WDDM NVIDIA GT 710 con cursor hardware y recorte pSrcSubRects',
      'VLC 3.0.23 reparado del crash de arranque en libvlccore.dll (WaitOnAddress movido a kernelbase_ros)',
      'Halo Combat Evolved verificado a 30–60 FPS con salida limpia y restauración de resolución en el camino XDDM 353.62'
    ],
    recentChanges: [
      'Soporte Btrfs >4 GiB + reporte NTFS + Steam 2026 GUI listos para pruebas directas de títulos comerciales como Left 4 Dead 2 (5 dic)',
      'Validación de renderizado simultáneo de GPU Caps Viewer + NvStereoUtilityOGL con recorte pSrcSubRects y cursor hardware (1–3 dic)'
    ],
    activeWork: 'Puerta G6: probar lanzamiento y rendimiento de juegos Steam (Source/D3D9) sobre WDDM GT 710, cerrar teardown 0x9c0 en GPU Caps y validar Halo CE sobre WDDM 365.19.',
    link: '/dashboard/compatibilidad'
  },
  {
    id: 'storage-btrfs',
    name: 'Almacenamiento, Btrfs (>4 GiB) & USB Hot-Plug',
    shortName: 'Btrfs & Discos',
    status: 'usable',
    progress: 84,
    category: 'kernel',
    kernel: 'Dual',
    modules: ['drivers/filesystems/btrfs/', 'drivers/filesystems/fastfat/', 'drivers/storage/', 'drivers/usb/', 'boot/bootdata/hivesys.inf'],
    description: 'Btrfs lectura/escritura listo para usuarios finales (BOOT_START, CRC32C SSE4.2, reporte NTFS a apps Win32, fin del BugCheck 0xCA) + USB 2.0 hot-plug estable.',
    workingNow: [
      'Btrfs lectura/escritura habilitado desde el arranque (Start = 0 / BOOT_START): las particiones Btrfs secundarias (ej. D: para juegos >4 GiB) se montan automáticamente incluso al instalar el sistema en C: FAT32',
      'Aceleración CRC32C por hardware SSE4.2 detectada en runtime vía CPUID en btrfs.sys y eliminación del BugCheck 0xCA (INVALID_PDO) al crear/formatear particiones',
      'Modo lie_about_fs_type() activo en ReactOS: las apps y juegos Win32 ven "NTFS" (evitando rechazos de instaladores/juegos), mientras el sistema, setup, diskpart y el Explorador ven "Btrfs"',
      'SATA AHCI DMA de 64 bits, NVMe y hot-plug USB 2.0 corregido (DNF_DEVICE_GONE a hijos, sin deadlock ni STALL EHCI)'
    ],
    recentChanges: [
      'btrfs.sys en BOOT_START por defecto + soporte multi-partición FAT32/Btrfs en el instalador gráfico (5 dic, ec4dc1cf25d)',
      'Reporte automático "NTFS" a aplicaciones Win32 normales en btrfs.sys (5 dic, 8b6c0762ea3)',
      'Fix de BugCheck 0xCA en FsRtlNotifyVolumeEvent + CRC32C por hardware SSE4.2 y fixes de hot-plug USB sin deadlocks (3–5 dic, 95517967475, eaffc34d91c, 8cdf7d4b68c)'
    ],
    activeWork: 'Optimización de rendimiento en escrituras grandes de juegos sobre Btrfs, validación de chkdsk en particiones mixtas y soporte futuro de USB 3.0 (xHCI).',
    link: '/drivers/sistemas-archivos'
  },
  {
    id: 'boot-ui-branding',
    name: 'Instalador Multi-Partición, Tema Caelum, Marca 1.0.0 & Boot',
    shortName: 'Setup, UI & Boot',
    status: 'stable',
    progress: 90,
    category: 'ui',
    kernel: 'Dual',
    modules: ['base/setup/reactos/', 'media/themes/Caelum/', 'ntoskrnl/inbv/bootanim.c', 'boot/bootdata/'],
    description: 'Instalador GUI multi-partición (C: FAT32 + D: Btrfs), drivers NVIDIA en reactos.cab, identidad ReactOS Gaming 1.0.0, tema Caelum y boot RLE4.',
    workingNow: [
      'Instalador gráfico (drivepage.c) permite crear y formatear varias particiones con sistemas de archivos distintos (ej. C: FAT32 + D: Btrfs) en una sola instalación con confirmación visual clara',
      'Drivers NVIDIA (nvlddmkm.sys + nvoglv32.dll) empaquetados directamente en reactos.cab para quedar instalados en disco de forma automática',
      'Versión 1.0.0 y marca ReactOS Gaming en 645 archivos, tema visual Caelum estilo Windows 7 y animación RLE4 GPU-fan sin penalización de arranque (23.0 s)',
      'Limpieza de DLLs inexistentes en syssetup.inf, rshell.dll empaquetado y KnownDlls verificados'
    ],
    recentChanges: [
      'Fix de formateo multi-partición en el instalador GUI (base/setup/reactos/drivepage.c) y btrfs.sys BOOT_START (5 dic, ec4dc1cf25d)',
      'Limpieza de syssetup.inf e inclusión directa de nvlddmkm.sys y nvoglv32.dll en reactos.cab (3–4 dic, f75bd783f2f, 0b680d992b7)'
    ],
    activeWork: 'Añadir controles comunes propios en Caelum, registrar Caelum en el selector del instalador y pulir mensajes de usuario final durante la instalación.',
    link: '/kernel/freeloader-boot'
  },
  {
    id: 'testing-ci',
    name: 'Arnés de Pruebas, Diagnóstico & CI (tools/nt6)',
    shortName: 'Testing & CI',
    status: 'stable',
    progress: 92,
    category: 'testing',
    kernel: 'Dual',
    modules: ['tools/nt6/', 'modules/rostests/', '.github/workflows/nt6-release.yml'],
    description: 'Ecosistema completo de verificación automatizada en QEMU (smoke, regtest, apps, audio WAV, NDIS 6, analizador de minidumps y workflow de releases ISO).',
    workingNow: [
      'Suites automatizadas: WDDM/dxgkrnl 271/271 (0 fallos), KsecBCrypt 104/104, GetQueuedCompletionStatusEx 74/74, Nt6AudioFfmpeg 14/14, Nt6AudioWave 8/8, Nt6AppV6 12/12',
      'Línea base completa del sistema instalado con 78–98 suites (7,447–8,724 pruebas) y analizador de logs reales hwlog.py',
      'Herramientas especializadas: apprun.py (capturas PNG + overlay qcow2), audiorun.py (análisis WAV), mdmp.py (minidumps) y peaudit.py',
      'Workflow GitHub Actions nt6-release.yml para publicar ISOs Release automatizadas'
    ],
    recentChanges: [
      'Incorporación de dwmtest.exe y dwmsharetest.exe para validación de puertas G2, G3, G4 y escena persistente (1–3 dic)',
      'Creación del workflow de releases ISO nt6-release.yml (27 nov, e0f2a903053)'
    ],
    activeWork: 'Resolver timeout de Nt6Ndis6Pnp en corrida completa de 96 suites y colisión de doble carga en DxgKrnlHandshake tras StartDxgKrnl.',
    link: '/debug/arnes-regresion-vision-general'
  }
]

export const getSubsystemProgress = () => {
  const total = subsystems.reduce((sum, s) => sum + s.progress, 0)
  return Math.round(total / subsystems.length)
}

export const getStatusCounts = () => {
  const counts = { stable: 0, usable: 0, beta: 0, alpha: 0, experimental: 0 }
  for (const s of subsystems) {
    if (counts[s.status] !== undefined) counts[s.status]++
  }
  return counts
}
