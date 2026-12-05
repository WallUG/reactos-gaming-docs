export const timelineCategories = [
  { id: 'all', label: 'Todos', color: '#38bdf8' },
  { id: 'gpu', label: 'GPU / WDDM', color: '#22c55e' },
  { id: 'dwm', label: 'DWM / Compositor', color: '#a855f7' },
  { id: 'kernel', label: 'Kernel / SMP', color: '#0ea5e9' },
  { id: 'audio', label: 'Audio', color: '#f59e0b' },
  { id: 'network', label: 'Red / NDIS 6', color: '#14b8a6' },
  { id: 'apps', label: 'Apps (Chrome / Steam)', color: '#ec4899' },
  { id: 'ui', label: 'UI / Marca / Boot', color: '#6366f1' },
  { id: 'testing', label: 'Testing / CI', color: '#84cc16' }
]

export const timelineEvents = [
  {
    id: 'btrfs-setup-enduser-ready',
    date: '2026-12-05',
    displayDate: '5 Dic 2026',
    phase: 'Usabilidad Final: Btrfs & Instalador Multi-Partición',
    title: 'Btrfs listo para usuarios finales (BOOT_START, SSE4.2, reporte NTFS) + Instalador GUI multi-partición',
    category: 'kernel',
    status: 'usable',
    impact: 'hito-mayor',
    commits: ['ec4dc1cf25d', '8b6c0762ea3', '95517967475'],
    modules: ['drivers/filesystems/btrfs/', 'ntoskrnl/fsrtl/', 'base/setup/reactos/drivepage.c', 'boot/bootdata/hivesys.inf'],
    summary: 'Preparación completa de Btrfs y del instalador gráfico para que cualquier usuario pueda instalar ReactOS en C: (FAT32) y usar D: (Btrfs) para juegos modernos >4 GiB sin comandos manuales ni edición de registro.',
    highlights: [
      'Instalador GUI (drivepage.c) reparado para crear y formatear varias particiones con formatos distintos (C: FAT32 + D: Btrfs) en una sola pasada con feedback visual claro',
      'btrfs.sys activado con Start = 0 (BOOT_START) por defecto para auto-montar particiones Btrfs secundarias desde el primer arranque',
      'Detección runtime CPUID de SSE4.2 para CRC32C por hardware en btrfs.sys y activación de lie_about_fs_type() reportando "NTFS" a apps/juegos Win32 normales (y "Btrfs" a OS/Explorer/setup)',
      'Guarda IopIsValidPhysicalDeviceObject en FsRtlNotifyVolumeEvent eliminando el BugCheck 0xCA (INVALID_PDO) al crear o formatear volúmenes nuevos'
    ],
    evidence: 'Compilado en Release bootcd.iso (SMP 4 smoke PASS en 23.0 s) y verificado montando partición D: Btrfs junto a C: FAT32 en hardware físico.'
  },
  {
    id: 'steam-2026-gui-gt710',
    date: '2026-12-05',
    displayDate: '5 Dic 2026',
    phase: 'Hito Aplicaciones Modernas — Steam 2026 GUI',
    title: 'HITO MAYOR: Cliente Steam 2026 GUI funcionando completo en hardware real GT 710 (25–60 FPS)',
    category: 'apps',
    status: 'beta',
    impact: 'hito-mayor',
    commits: ['defdd9a9626', '96f4a89db9e', '3392c5830d6', '9ceb7185f80', '10e098bc4b5', '2d8bbc9bd12', '892613f8f10'],
    modules: ['drivers/network/afd/', 'dll/win32/msafd/', 'dll/win32/uxtheme/', 'dll/directx/wine/wined3d/', 'ntoskrnl/mm/'],
    summary: 'El cliente de escritorio oficial de Steam 2026 (sin parches) ya permite iniciar sesión, chatear con amigos, navegar la tienda/noticias y explorar toda la biblioteca de juegos de forma fluida en PC físico.',
    highlights: [
      'afd.sys fragmenta correctamente envíos stream >8 KB (AfdConnectedSocketWriteData) y msafd.dll implementa WSPDisconnectEx sobre IOCTL_AFD_DISCONNECT',
      'uxtheme.dll implementa los ordinales Dark Mode de Windows 10 (104 y 132–139); WineD3D/DXGI/D3D11 suman SwapChain2/3, formatos B8G8R8A8_SRGB/R8G8B8A8, versión WDDM 31.0.x.x y fallback GDI de swapchain',
      'ntoskrnl/mm atiende consultas y fallos sobre VadDevicePhysicalMemory en O(1) y permite la red de seguridad MmDeleteProcessAddressSpace en regiones críticas',
      'Limpieza de trazas seriales en rutas calientes bajo UserEnterExclusive (windc.c, region.c, glsl_shader.c) mejorando la fluidez de la UI'
    ],
    evidence: 'Validado en PC físico H81 + NVIDIA GT 710 WDDM: login, chat de amigos, tienda, noticias y biblioteca operativa a 25–60 FPS.'
  },
  {
    id: 'wddm-reschange-100-usb-power',
    date: '2026-12-04',
    displayDate: '3–5 Dic 2026',
    phase: 'Estabilización WDDM, Cursor Hardware, USB & Apagado ACPI',
    title: 'Cambio de resolución en vivo 100% cerrado en GT 710, cursor hardware WDDM, hot-plug USB y apagado PnP bottom-up',
    category: 'gpu',
    status: 'beta',
    impact: 'hito-mayor',
    commits: ['2815f859d76', '91133a20e56', 'ad1bfb68964', '8dfa52a7dcf', 'd69133d0ec5', 'e56cf096e12', '95076562225', 'eaffc34d91c', '180e971338b', '0b680d992b7'],
    modules: ['drivers/wddm/dxgkrnl/', 'win32ss/gdi/eng/cdddisp.c', 'ntoskrnl/po/power.c', 'drivers/usb/', 'boot/bootdata/'],
    summary: 'Bloque integral de calidad para uso diario: cambio de resolución dinámico cerrado al 100% en GT 710, cursor hardware, drivers NVIDIA instalados automáticamente en disco, hot-plug USB sin bloqueos y apagado PnP en orden correcto.',
    highlights: [
      'Cambio de resolución en vivo 100% verificado en GT 710: orden global g_DxgkrnlMiniportLock -> SubmissionMutex, drenaje de fences al destruir primaria, rollback real LastGood, seguridad de cursor a >DISPATCH_LEVEL y ciclo de vida por PDEV en cdddisp',
      'Reciclaje/coalescing de rangos VRAM/apertura, respaldo MDL en apertura/Lock, cursor por hardware WDDM (DxgkDdiSetPointerShape/Position), recorte pSrcSubRects e inclusión de nvlddmkm.sys/nvoglv32.dll en reactos.cab',
      'Apagado ACPI bottom-up (hijos antes que padres en ntoskrnl/po/power.c) corrigiendo el assert entre RTKVHDA.sys y HDAudBus.sys',
      'Hot-plug USB 2.0 seguro (DNF_DEVICE_GONE a hijos, corrección de deadlock USB/EHCI STALL y broadcast síncrono en Explorer) + fixes SMP en KeQueryBasePriorityThread/KeUnstackDetachProcess'
    ],
    evidence: 'Cambio de resolución confirmado al 100% en GT 710 real; SMP 4 smoke PASS; apagado PnP y hot-plug USB validados.'
  },
  {
    id: 'dwm-persistent-scene',
    date: '2026-12-03',
    displayDate: '2–3 Dic 2026',
    phase: 'Plan DWM / Escena Persistente',
    title: 'Compositor DWM con escena persistente, z-order, IOCTL dedicado y arbitraje de scanout',
    category: 'dwm',
    status: 'experimental',
    impact: 'hito-mayor',
    commits: ['b1b3bc02e2f', 'b18ec816335', '5f41e4f17b0'],
    modules: ['win32ss/dwm/milcore/', 'drivers/wddm/dxgkrnl/', 'modules/rostests/apitests/dxgkrnl/'],
    summary: 'MilCoreCompositorCompose compone el escritorio GDI real junto a las ventanas OpenGL en z-order con clipping HRGN, despacha vía IOCTL_DXGKRNL_COMPOSITOR_PRESENT y arbitra el scanout para ser la única fuente activa cuando DWM está en ON.',
    highlights: [
      'Arbitraje de scanout (b1b3bc02e2f): con DWM activo el worker GDI cede la pantalla a la escena compuesta, eliminando alternancia/parpadeo entre productores',
      'El timer solo compone con DWM ON, únicamente FrameReady señala FrameComposed y el Present de cada ventana usa el modo activo de la escena (no el tamaño del staging)',
      'Separación limpia de SceneControl, publicación de acks ComposedSequence/ComposedCount y serialización bajo g_WvSceneMutex; modo OFF por defecto con fallback directo intacto'
    ],
    evidence: 'Compilado en bootcd-release-con-nvidia-dwm-scene4.iso (md5 54e2cc14d7bbd84d2a4acd7108bec87e); pendiente validación visual en GT 710.'
  },
  {
    id: 'gdi-shadow-nvidia-hotplug',
    date: '2026-12-02',
    displayDate: '2 Dic 2026',
    phase: 'Hito GPU Total (Fases A, B y C)',
    title: 'HITO MAYOR: Presentación del escritorio 100% por GPU (fin del modo híbrido CPU/PRAMIN) + Modos dinámicos y Hotplug',
    category: 'gpu',
    status: 'beta',
    impact: 'hito-mayor',
    commits: ['7c6d0bf6081', '8da579accd8', '587b7ad0bd5', 'e8ea21dff7c', 'cbed1aab8b8', '20bd643a671'],
    modules: ['drivers/wddm/dxgkrnl/', 'win32ss/gdi/eng/cdddisp.c', 'win32ss/gdi/eng/ldevobj.c'],
    summary: 'La presentación del escritorio deja de ser híbrida: se elimina el volcado CPU/PRAMIN y ahora todo el escritorio GDI se presenta íntegramente por el motor Blit de la GPU NVIDIA (SHADOWSURFACE), conviviendo con programas 3D OpenGL mediante recorte real.',
    highlights: [
      'Presentación 100% por GPU confirmada en GT 710 física: SHADOW NVIDIA OK, 372 D3DKMTPresent -> 0x0, 0 copias híbridas PRAMIN, 0 timeouts y 0 crashes',
      'Retirada de 555 líneas de experimentos de arranque, canarios y esperas ciegas de 200 ms',
      'Recorte GDI alrededor de áreas cliente OpenGL (DxgkIntWvGetShadowClipRects) para que escritorio y programas 3D OpenGL convivan sin parpadeo ni sobrescritura',
      'Selección dinámica del modo real del monitor vía DxgkDdiRecommendMonitorModes y baseline estable de hotplug PDEV (KeAttachProcess + LDEV interno)'
    ],
    evidence: 'Logs reales 20261202_142611.txt y 20261202_184902.txt en GT 710 física (escritorio en modo GPU puro sin retorno PRAMIN).'
  },
  {
    id: 'dwm-gates-g3-g4',
    date: '2026-12-02',
    displayDate: '2 Dic 2026',
    phase: 'Plan DWM (P3/G3 y P4/G4)',
    title: 'Puertas G3 (Superficies Compartidas Reales) y G4 (DWM Experimental A/B) cerradas en GT 710',
    category: 'dwm',
    status: 'experimental',
    impact: 'hito-mayor',
    commits: ['1f302b69245', '1111b7443ea', '5b8149aab64', '45b3aec7ead', '2cff0e83934'],
    modules: ['dll/win32/dwmapi/', 'drivers/wddm/dxgkrnl/dxgcompositor.c', 'modules/rostests/apitests/dxgkrnl/'],
    summary: 'Implementación real de DwmpDxGetWindowSharedSurface / DwmpDxUpdateWindowSharedSurface con secciones por HWND y modo DWM experimental reversible con fallback garantizado.',
    highlights: [
      'Puerta G3 cerrada: objetos reales DxgKrnlWindowSurface_<pid>_<hwnd>, transferencia entre procesos, dos ventanas concurrentes, redimensionado, doble cierre y terminación anormal validados con dwmsharetest',
      'Puerta G4 cerrada: DWM OFF por defecto, dwmtest --on con transiciones OFF→ON→OFF y ON→fallo inducido→OFF conservando Blit directo NVIDIA',
      'Inicio de P5: drenaje de fences al destruir contextos (81b37dd42dc) y sondas createDc para aislar crash 0x9c0 en GPU Caps'
    ],
    evidence: 'Validado en hardware real GT 710 con dwmsharetest.exe (PASS completo) y dwmtest.exe.'
  },
  {
    id: 'opengl-gt710-hito-g2',
    date: '2026-12-01',
    displayDate: '1 Dic 2026',
    phase: 'Hito 3D OpenGL & Plan DWM (P1 y P2/G2)',
    title: 'HITO HISTÓRICO: Programas 3D abren y presentan por OpenGL hardware en NVIDIA GT 710 + Puerta G2 cerrada',
    category: 'gpu',
    status: 'beta',
    impact: 'hito-mayor',
    commits: ['5221e0f767a', '31b383a6a6c', 'b5ff0d10d16', 'e47770d7d63', 'af589eaa999', '85353f8d156', 'c9b1d9d488e', '501c92216be'],
    modules: ['drivers/wddm/dxgkrnl/dxgwddm.c', 'win32ss/gdi/ntgdi/d3dkmt.c', 'dll/win32/dwmapi/'],
    summary: 'Superación definitiva del bloqueo del Paso 15 (GR_FAULT_DURING_CTXSW): los programas 3D ya abren, renderizan y presentan directamente en pantalla a través de OpenGL hardware (nvoglv32.dll) en la GT 710 física, junto con el cierre de P1 y la Puerta G2 del compositor.',
    highlights: [
      'Programas 3D reales (GPU Caps Viewer / Tessellation y NvStereoUtilityOGL) abren y presentan directamente vía OpenGL hardware en GT 710 (1,265 Present -> 0x0)',
      'FillVram ejecutado tras OpenAllocation enlaza el Context Save Area del canal 3D (grctx=0x40020004 / 0x40640004) eliminando el antiguo fallo de contexto GR',
      'P1 cerrada: presentación exacta dentro del área cliente (Wnd->rcClient), movimiento, redimensionado y pantalla completa (442 Present -> 0x0, 0 errores)',
      'P2 / Puerta G2 cerrada: pipeline VRAM → STAGINGSURFACE → compositor → primary con dos aplicaciones OpenGL simultáneas y z-order (564 y 545 Present -> 0x0)'
    ],
    evidence: 'Confirmado visualmente y por log serie real (20261201_112935.txt, 152203.txt, 201439.txt, 203250.txt) en PC H81 + GT 710.'
  },
  {
    id: 'wddm-chain-icd-knowndlls',
    date: '2026-11-29',
    displayDate: '29–30 Nov 2026',
    phase: 'Plan NVIDIA 365.19 & Arranque ICD',
    title: 'Cadena WDDM 1.3 completa, empaquetado de nvoglv32.dll y fix de KnownDlls PE',
    category: 'gpu',
    status: 'beta',
    impact: 'avance',
    commits: ['e9cb4faa7cd', '33871e80ae6', 'b57b9e0d8c8', '5929d2f584b'],
    modules: ['drivers/wddm/dxgkrnl/', 'dll/win32/lz32/', 'dll/win32/rsabase/', 'dll/win32/softpub/'],
    summary: 'Integración de residency por DXGK_OPERATION_TRANSFER, TDR, fences aislados con CAS, inclusión oficial del ICD OpenGL nvoglv32.dll y reparación de bandera IMAGE_FILE_DLL en DLLs forward-only.',
    highlights: [
      'Contrato WDDM 1.x vs 2.0 decidido por export (DxgkInitialize vs DpiInitialize), regresión WDDM 271/271 en verde',
      'ICD nvoglv32.dll integrado en la ISO NVIDIA Release resolviendo 61 funciones D3DKMT*',
      'Fix del enlazador C en lz32.dll, rsabase.dll y softpub.dll eliminando el crash fatal 0xc000021a en smss'
    ],
    evidence: 'Arranque real confirmado en PC físico H81 + GT 710 (log 20261130_004610.txt) sin bugchecks en 2,006 líneas.'
  },
  {
    id: 'hda-audio-chrome-steam-breakthrough',
    date: '2026-11-28',
    displayDate: '28 Nov 2026',
    phase: 'Audio Real, Chrome SMP & Steam x32',
    title: 'Audio limpio en H81+ALC662, Chrome multipestaña/descargas resueltas y Steam WebUI conectado',
    category: 'audio',
    status: 'usable',
    impact: 'hito-mayor',
    commits: ['af4896d0fda', 'ed5cac302a6', 'df6247549da', '6392b8abbb4', '65c91f36e9f', '25348a64d42'],
    modules: ['drivers/wdm/audio/hdaudbus/', 'drivers/wdm/audio/backpln/portcls/', 'sdk/lib/rtl/threadpool.c', 'dll/win32/shell32/', 'dll/win32/comdlg32/', 'drivers/network/afd/'],
    summary: 'Jornada clave en usabilidad real: 6 fixes DMA eliminan toda distorsión de audio en hardware físico, Chrome gana multipestaña SMP estable + descargas/diálogos Vista+ y Steam levanta su WebSocket local.',
    highlights: [
      'Audio Realtek ALC662 limpio en PC real (TCSEL/No-Snoop, MmNonCached en CORB/RIRB/BDL, SD_LPIBA MMIO, BlockAlign + clflush)',
      'RtlRegisterWait multiplexado (244 → ~48 hilos en Chrome Browser) + fix lost-wakeup CondVar/KeyedEvent confirmado en PC real de 4 núcleos',
      'IFileOperation y IFileOpenDialog/IFileSaveDialog: descargas reales en Chrome 158 (state=1, interrupt_reason=0) y fix SMP en KdpTimeSlipWork',
      'Emulación IPv6 loopback (::1 ↔ 127.0.0.1), SIO_KEEPALIVE_VALS y AfdSuperAccept: Steam WebUI conecta su WebSocket y muestra interfaz nativa'
    ],
    evidence: 'Confirmado en PC real H81+ALC662 (audio y Chrome multipestaña) y en QEMU (descargas Chrome y transporte WebUI de Steam).'
  },
  {
    id: 'chrome-release-perf-vlc-ci',
    date: '2026-11-27',
    displayDate: '27 Nov 2026',
    phase: 'Chrome Release, Rendimiento, VLC & CI',
    title: 'Chrome 158 en ISO Release, PAT Write-Combining, 60 Hz, audio YouTube sin cortes, VLC y CI Releases',
    category: 'apps',
    status: 'usable',
    impact: 'hito-mayor',
    commits: ['9880f6ae40d', 'e19aa81cdd7', 'ed1bd6bf88a', 'fc28bdd0567', '154eab0d34e', 'b2dc3a697df', '99c1e8f51d7', 'e0f2a903053'],
    modules: ['ntoskrnl/ke/i386/patpge.c', 'win32ss/drivers/displays/framebuf/', 'dll/win32/mmdevapi/', 'dll/win32/kernelbase/', '.github/workflows/nt6-release.yml'],
    summary: 'Salto masivo de rendimiento y estabilidad en todo el sistema: Chrome 158 pasa de 0.05 a 17.5+ FPS, YouTube reproduce audio continuo con 0% dropouts, se corrigen carreras SMP críticas y arranca VLC 3.0.23.',
    highlights: [
      'PAT Write-Combining real + shadow buffer en RAM para framebuf.dll + fix de tasa de refresco 1 Hz → 60 Hz',
      'WASAPI/WaveRT sincronizado con timeBeginPeriod(1) y reloj QPC: 36.41 s de audio Web Audio + Canvas con 0.000% dropouts',
      'Fix de BSOD SMP 0x139 (KeEnterGuardedRegion) y carrera ABA en tabla de handles; nueva DLL wevtapi.dll (35 exports)',
      'VLC 3.0.23 reparado moviendo WaitOnAddress a kernelbase_ros y publicación automatizada de ISOs vía nt6-release.yml'
    ],
    evidence: 'Verificado end-to-end en ISO Release bootcd (nodrv-silent), pruebas WAV de audio y pruebas SMP.'
  },
  {
    id: 'rebranding-100',
    date: '2026-11-26',
    displayDate: '26 Nov 2026',
    phase: 'Identidad & Marca 1.0.0',
    title: 'Rebranding integral a ReactOS Gaming 1.0.0',
    category: 'ui',
    status: 'stable',
    impact: 'avance',
    commits: ['b21a6c8364a', '27d81f7b9fd', '7bbd59daf9f'],
    modules: ['sdk/include/reactos/version.cmake', 'base/', 'dll/', 'media/'],
    summary: 'El núcleo pasa de 0.4.17 a 1.0.0 y toda la interfaz visible del sistema adopta la identidad ReactOS Gaming con nuevos logotipos, iconos y recursos traducidos.',
    highlights: [
      '645 archivos actualizados (incluidos 194 archivos de localización) y 873 objetivos .res compilando limpio',
      'Identificación NT 6.0 Build 6002 SP2 con identidad de producto ReactOS Gaming 1.0.0'
    ],
    evidence: 'Compilación limpia completa y verificación visual en escritorio y pantallas del sistema.'
  },
  {
    id: 'chrome-158-sandbox-browse',
    date: '2026-11-24',
    displayDate: '24–26 Nov 2026',
    phase: 'Chromium / NT6 Userland',
    title: 'Google Chrome 158 instala, arranca y navega HTTPS con sandbox completo',
    category: 'apps',
    status: 'usable',
    impact: 'hito-mayor',
    commits: ['d74bb09dbf7', 'e34c9821559', 'b6b86cf9b55', '1c7dd402e22', 'b8ad40eeb88', '420f2631a3a'],
    modules: ['dll/win32/kernel32/kernel32_vista/', 'dll/win32/ncrypt/', 'dll/win32/bcrypt/', 'ntoskrnl/se/', 'dll/win32/combase/'],
    summary: 'Implementación real de 23 imports Win8/10, ncrypt.dll, ECDSA P-256/P-384, tokens Vista+, Job UI restrictions y marshaling COM para correr el instalador oficial y navegador moderno de Google sin --no-sandbox.',
    highlights: [
      'Instalador oficial ChromeStandaloneSetup.exe (GoogleUpdater 159) ejecuta de principio a fin sin banderas especiales',
      'Navegación HTTPS real (example.com, Wikipedia, Google reCAPTCHA) con el sandbox multiproceso de Chromium habilitado',
      'SRWLock wait-on-address, NtCancelIoFileEx, NtCompareObjects y ProcessHandleTable'
    ],
    evidence: 'Capturas de renderizado reales y bitácora completa en docs/nt6/CHROMIUM-NT6.md.'
  },
  {
    id: 'real-hw-smp-wavert',
    date: '2026-11-23',
    displayDate: '23–24 Nov 2026',
    phase: 'Hardware Real SMP & Audio WaveRT',
    title: 'Escritorio ACPI SMP de 4 núcleos en PC real + RTKVHDA.sys WaveRT sin Código 10',
    category: 'kernel',
    status: 'usable',
    impact: 'hito-mayor',
    commits: ['a70ddf906d4', '1e4ddb26baa', '875736776d3', '3a8f4d15877', '08034325890'],
    modules: ['hal/halx86/apic/', 'ntoskrnl/kdbg/', 'drivers/wdm/audio/backpln/portcls/', 'boot/bootdata/'],
    summary: 'Resolución de 13 fallos críticos en la placa física BIOSTAR H81MHV3 (incluyendo carga de símbolos KDBG a DISPATCH_LEVEL y DMA AHCI de 64 bits) e implementación completa de CPortPinWaveRT.',
    highlights: [
      'Escritorio completo con halmacpi.dll + ntkrnlmp.exe confirmado en PC físico Intel i3-4170',
      'RTKVHDA.sys (Realtek ALC662) inicia limpio en placa real reportando "funciona correctamente"',
      'Empaquetado de rshell.dll (Menú Inicio) e instalación multiprocesador habilitada por defecto'
    ],
    evidence: 'Log real MobaXterm_COM9USBSerialPortCOM99_20261124_004407.txt y sección 0.00 de ESTADO-ACTUAL.md.'
  },
  {
    id: 'ksecdd-ndis6-smp-bringup',
    date: '2026-11-21',
    displayDate: '21–22 Nov 2026',
    phase: 'CNG Kernel, NDIS 6.0 & SMP Bring-Up',
    title: 'Modelo miniport NDIS 6.0 (35 exports), CNG en ksecdd.sys (104/104) y arranque SMP',
    category: 'network',
    status: 'usable',
    impact: 'hito-mayor',
    commits: ['214012cb588', 'ad29680f587', '32206f169c9', 'cb8594ea59d', '66f0d876240'],
    modules: ['drivers/network/ndis/ndis/ndis6.c', 'drivers/crypto/ksecdd/', 'ntoskrnl/ke/', 'hal/halx86/'],
    summary: 'Implementación de 12 APIs criptográficas BCrypt* en kernel, construcción completa de la capa miniport NDIS 6.0 con puente NDIS 5 y portabilidad inicial de ACPI APIC SMP con IPI/TLB shootdown.',
    highlights: [
      'KsecBCrypt kmtest: 104/104 pruebas pasadas con vectores NIST, desbloqueando el driver Realtek RTKVHDA.sys',
      'ndis6.c (94 KB, 35 exports): e1000n6.sys obtiene DHCP y responde ping 4/4 (0% pérdida); rtlh86.sys resuelve imports y entra a MiniportInitializeEx',
      'Shootdown TLB en Mm/SysPte, IPI con freeze y serialización atómica en NDIS SMP'
    ],
    evidence: 'Suites KsecBCrypt (104/104), ndis6run.py con e1000n6.sys y pruebas QEMU SMP.'
  },
  {
    id: 'stage8-steamcmd',
    date: '2026-11-21',
    displayDate: '21 Nov 2026',
    phase: 'Etapa 8 — SteamCMD',
    title: 'SteamCMD se autoactualiza, inicia sesión y descarga un depot real de 67.8 MB',
    category: 'apps',
    status: 'usable',
    impact: 'hito-mayor',
    commits: ['da4bbd9dbce', '29a8ac7f7af', 'f5d53e7ccbb'],
    modules: ['dll/win32/kernel32/kernel32_vista/', 'sdk/lib/rtl/srw.c', 'tools/nt6/steam/'],
    summary: 'Validación de TLS 1.2 contra servidores de Valve, implementación de GetQueuedCompletionStatusEx (74/74) y corrección de RtlTryAcquireSRWLockShared logrando descargas completas en SteamCMD.',
    highlights: [
      'Autoactualización real de 43.5 MB y conexión WebSocket con Content Managers de Valve',
      'Login anónimo exitoso y descarga + validación íntegra de App 1007 (67.8 MB)',
      'Suite apitest de GetQueuedCompletionStatusEx: 74/74 en verde'
    ],
    evidence: 'Documentado con logs de corrida completa en docs/nt6/ETAPA8-STEAM.md.'
  },
  {
    id: 'stage7-audio-caelum-bootanim',
    date: '2026-11-20',
    displayDate: '20–21 Nov 2026',
    phase: 'Etapa 7 — Audio, Tema & Boot',
    title: 'WASAPI shared-mode, FFmpeg 8.1.1 LGPL, Tema Caelum Win7 y animación de arranque Gaming',
    category: 'ui',
    status: 'stable',
    impact: 'avance',
    commits: ['afcad0b7872', 'd606c520995', '07e128508c8', 'a71c6161df7'],
    modules: ['dll/win32/mmdevapi/', 'media/themes/Caelum/', 'ntoskrnl/inbv/bootanim.c', 'tools/nt6/ffmpeg-lgpl.sh'],
    summary: 'Construcción de la pila multimedia moderna (WASAPI + FFmpeg LGPL) y renovación estética con el tema visual Caelum y pantalla de arranque animada sin sobrecosto de tiempo.',
    highlights: [
      'IAudioClient compartido sobre waveOut + 5 DLLs FFmpeg 8.1.1 LGPL (Nt6AudioFfmpeg 14/14, Nt6AudioWave 8/8)',
      'Tema visual Caelum estilo Windows 7 Basic como predeterminado del sistema',
      'Animación RLE4 de ventilador GPU + 16 LEDs PCIe POST manteniendo 23.0 s de arranque'
    ],
    evidence: 'Informes ETAPA7-AUDIO.md, ETAPA7-INTERFAZ.md y ETAPA7-ANIMACION-ARRANQUE.md.'
  },
  {
    id: 'nvidia-display-scanout',
    date: '2026-11-15',
    displayDate: '15–20 Nov 2026',
    phase: 'Etapa 9 — Salida Física NVIDIA',
    title: 'NVIDIA GT 710 enciende monitor físico, muestra escritorio y ejecuta comandos GPU en VRAM',
    category: 'gpu',
    status: 'usable',
    impact: 'hito-mayor',
    commits: ['ac76007e338', 'a54984201fa', 'bc6414c664d', 'b3447b03977', 'f6def88d6e6'],
    modules: ['drivers/wddm/dxgkrnl/dxgwvidpn.c', 'drivers/wddm/dxgkrnl/dxgprobe.c', 'win32ss/gdi/eng/cdddisp.c'],
    summary: 'Primer encendido de señal física desde nvlddmkm.sys 365.19 con CommitVidPn, primer escritorio visible 1024×768×32 en la GT 710 y confirmación de ejecución real de comandos GPU con interrupciones de fence.',
    highlights: [
      'Layouts WDK 8.1 de DXGKARG_COMMITVIDPN y SetVidPnSourceAddress corregidos: la GT 710 da señal de video real',
      'Sombra GDI inicial en cdddisp.c habilitando el primer escritorio visible sobre el miniport propietario',
      'SubmitCommand en nodo 6 de paginación, Fill/Copy VRAM→VRAM, fences por interrupción y scanout calibrado en 0x300000'
    ],
    evidence: 'Capturas en PC real e informes INFORME-SCANOUT-NVIDIA.md e INFORME-SUBMITCOMMAND-NVIDIA.md.'
  },
  {
    id: 'nvidia-kmd-loads',
    date: '2026-11-05',
    displayDate: '5–14 Nov 2026',
    phase: 'Etapa 6.29–6.30 — Carga NVIDIA 365.19',
    title: 'nvlddmkm.sys 365.19 resuelve 286 imports, supera crash AF384 y completa StartDevice',
    category: 'gpu',
    status: 'beta',
    impact: 'hito-mayor',
    commits: ['0f7b1b7a39c', '6c13e70ebb8', '062f4019215', 'b53bbc737b9', '71d36404eac'],
    modules: ['drivers/wddm/dxgkrnl/', 'ntoskrnl/', 'drivers/wdf/'],
    summary: 'Carga real del miniport WDDM propietario de NVIDIA en ReactOS: resolución de 286 imports del kernel, wdfldr, 31 callbacks DxgkCb*, corrección del crash de lista de recursos y conexión de ISR.',
    highlights: [
      'Corregido el bugcheck 0x7E en nvlddmkm+0xAF384 (alineación empaquetada de 4 bytes en CM_PARTIAL_RESOURCE_DESCRIPTOR)',
      'DxgkDdiAddDevice y DxgkDdiStartDevice completados con éxito reportando 3 fuentes VidPn y 7 salidas hijas en GT 710'
    ],
    evidence: 'Informes E6-29-DRIVER-NVIDIA-CARGA.md y E6-30-MINIPORT-REAL-WDDM.md.'
  },
  {
    id: 'stage4-6-dxgkrnl-core',
    date: '2026-10-25',
    displayDate: '25 Oct – 5 Nov 2026',
    phase: 'Etapas 4, 5 y 6 (WDDM R0–R5)',
    title: 'Construcción del núcleo WDDM: dxgkrnl.sys, 60 D3DKMT*, VidPn, Scheduler y DEVPKEYs',
    category: 'gpu',
    status: 'stable',
    impact: 'hito-mayor',
    commits: ['7062af3d12a', 'ee8205f5c30', 'b4f588b1ce4', '3dc810ff3c7', '19209adf9b3', '33b704cf66e'],
    modules: ['drivers/wddm/dxgkrnl/', 'win32ss/gdi/ntgdi/d3dkmt.c', 'win32ss/gdi/gdi32_vista/', 'dll/vulkan/wddm_icd/'],
    summary: 'Arquitectura completa de la pila WDDM de ReactOS Gaming desde cero: gestor VidPn, allocations, sincronización, planificador GPU, handover de compositor, propiedad exclusiva y esqueleto Vulkan ICD.',
    highlights: [
      '60 syscalls/exports D3DKMT* cableados desde gdi32_vista hasta win32k y dxgkrnl.sys',
      'Miniport display-only wddm_dod operativo y suites apitest 100% en verde (VidPn 27/27, Alloc 17/17, Sync 19/19, Sched 33/33, Present 34/34, Compositor 25/25, Ownership 27/27)',
      'DEVPKEYs PnP, grupos de procesadores, soporte de INF Vista y negociación NDDI WDDM 1.x'
    ],
    evidence: 'Informes ETAPA4.md, ETAPA5.md, ETAPA6.md y WDDM-ROADMAP.md.'
  },
  {
    id: 'stage0-3-nt6-foundation',
    date: '2026-10-20',
    displayDate: '20–23 Oct 2026',
    phase: 'Etapas 0, 1, 2 y 3 — Cimientos NT 6.0',
    title: 'Inicio de feat/nt6-integration: Dual Kernel NT 6.0.6002, API Sets y arnés headless',
    category: 'testing',
    status: 'stable',
    impact: 'hito-mayor',
    commits: ['ccda6d88c94', 'bea3c74258f', '2599b30e226', 'c25ca1eadae', 'b47f619f439'],
    modules: ['sdk/include/', 'dll/win32/kernel32/', 'ntoskrnl/kse/', 'tools/nt6/'],
    summary: 'Establecimiento del contrato de compilación dual NT 5.2 / NT 6.0.6002 SP2, APIs base de Vista, shim KSE versionlie por llamante y arnés reproducible de regresión en QEMU headless.',
    highlights: [
      'Selector de compilación DLL_EXPORT_VERSION=0x600 y versión de producto 6.0.6002 SP2 seleccionable',
      'Redirección de API Sets corregida, SetFileInformationByHandle, DPI Vista+ y FLS en PEB',
      'Herramientas smoke.py, regtest.py e inventory.py fijando línea base medible para toda la rama'
    ],
    evidence: 'Informes BASELINE.md, CONTRATOS-NT6.md, ETAPA2.md y ETAPA3.md.'
  },
  {
    id: 'main-halo-ce-xddm',
    date: '2026-09-12',
    displayDate: '12 Sep 2026 (base main)',
    phase: 'Base Gaming (XDDM 353.62)',
    title: 'Halo Combat Evolved jugable a 30–60 FPS en GT 710 física sobre XDDM',
    category: 'apps',
    status: 'usable',
    impact: 'avance',
    commits: ['7846249175b'],
    modules: ['ntoskrnl/ke/', 'ntoskrnl/kse/', 'win32ss/gdi/'],
    summary: 'Hito fundacional en main antes de abrir la integración NT6/WDDM: correcciones de FPU #NM, orden de limpieza DRIVEROBJ y restauración de resolución haciendo jugable Halo CE en hardware real.',
    highlights: [
      'Campaña 3D jugable a 30–60 FPS en NVIDIA GeForce GT 710 con driver XDDM 353.62',
      'Salida limpia restaurando resolución 1366×768 y ajuste csmt=0 en WineD3D'
    ],
    evidence: 'Documentado en GAMING-CHANGES.md de la rama main.'
  }
]
