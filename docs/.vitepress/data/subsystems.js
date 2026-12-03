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
  headCommit: 'b1b3bc02e2f',
  headDate: '3 dic 2026',
  startDate: '20 oct 2026',
  totalCommits: 1103,
  filesChanged: 1497,
  insertions: 160523,
  deletions: 7758,
  activeDays: 45,
  commitsByMonth: [
    { month: 'Oct 2026', count: 159 },
    { month: 'Nov 2026', count: 889 },
    { month: 'Dic 2026 (1–3)', count: 55 }
  ]
}

export const subsystems = [
  {
    id: 'kernel-smp',
    name: 'Núcleo (ntoskrnl) & ACPI SMP / HAL',
    shortName: 'Kernel & SMP',
    status: 'beta',
    progress: 85,
    category: 'kernel',
    kernel: 'Dual (NT 5.2 / 6.0)',
    modules: ['ntoskrnl/ke/', 'ntoskrnl/ex/', 'ntoskrnl/mm/ARM3/', 'ntoskrnl/io/', 'ntoskrnl/kse/', 'hal/halx86/apic/'],
    description: 'Dual Kernel NT 5.2/6.0.6002, ACPI SMP de 4 hilos en PC real, PAT Write-Combining, temporizadores de 1 ms y seguridad Vista+.',
    workingNow: [
      'Arranque ACPI SMP de 4 núcleos/hilos (halmacpi.dll + ntkrnlmp.exe) confirmado hasta escritorio completo en placa real H81',
      'PAT Write-Combining real en x86 sincronizado por IPI y resolución de temporizador de 1 ms (ExSetTimerResolution)',
      'DMA AHCI/HAL de 64 bits, MDLs hasta 2 GB, grupos de procesadores, DPCs dirigidos y propiedades DEVPKEY PnP',
      'Integridad de tokens Vista+, restricciones Job UI, NtCancelIoFileEx, NtCompareObjects y KSE versionlie por módulo'
    ],
    recentChanges: [
      'Corrección de BSOD 0x139 en KeEnterGuardedRegion bajo GCC -O2 y carrera ABA en tabla de handles (27 nov)',
      'Corrección de carrera lost-wakeup en KeyedEvent/CondVar y assert SMP en KdpTimeSlipWork (28 nov)',
      'ACPI MP establecido como tipo de equipo x86 predeterminado en el instalador (24 nov)'
    ],
    activeWork: 'Apagado/reinicio ACPI limpio (PoStartNextPowerIrp), soporte MSI/MSI-X en PCI y clases pendientes de información de memoria/prioridad de página.',
    link: '/kernel/vision-general'
  },
  {
    id: 'wddm-nvidia',
    name: 'WDDM (dxgkrnl.sys) & Miniport NVIDIA 365.19',
    shortName: 'WDDM & NVIDIA',
    status: 'beta',
    progress: 72,
    category: 'gpu',
    kernel: 'NT 6.x',
    modules: ['drivers/wddm/dxgkrnl/', 'win32ss/gdi/ntgdi/d3dkmt.c', 'win32ss/gdi/eng/cdddisp.c', 'boot/bootdata/livecd/nvlddmkm.sys'],
    description: 'Presentación del escritorio 100% por GPU (ya no híbrida CPU/PRAMIN) y presentación 3D OpenGL real mediante nvlddmkm.sys 365.19 en GT 710 física.',
    workingNow: [
      'Presentación del escritorio totalmente por GPU NVIDIA: D3DKMDT_STANDARDALLOCATION_SHADOWSURFACE presentada por Blit hardware (SHADOW NVIDIA OK, 0 copias híbridas PRAMIN)',
      'Driver propietario nvlddmkm.sys 365.19 pasa AddDevice/StartDevice (3 fuentes, 7 hijos), ISR, CommitVidPn y controla la salida física real',
      'Programas 3D abren y presentan por OpenGL hardware: grctx=0x40020004 enlazado, SOURCE_INDEX=1, DESTINATION_INDEX=2, referencia primary por dispositivo y coordenadas de área cliente',
      'Modos dinámicos vía DxgkDdiRecommendMonitorModes, recorte GDI alrededor de ventanas OpenGL y baseline de hotplug PDEV validado; 271/271 pruebas WDDM en verde'
    ],
    recentChanges: [
      'Superación definitiva del antiguo Paso 15 (GR_FAULT_DURING_CTXSW) ejecutando FillVram tras OpenAllocation (1 dic)',
      'Migración del escritorio GDI de PRAMIN CPU a Blit NVIDIA SHADOWSURFACE + retirada de 555 líneas de experimentos de arranque (2 dic)',
      'Recorte GDI/OpenGL, selección de modo real del monitor y recreación de PDEV en sesión válida para hotplug (2 dic)'
    ],
    activeWork: 'Fase P5 (cerrar ST_VA_UPDATE 0xc00000e8, MMU/PGRAPH residuales y teardown 0x9c0), prueba física VGA↔HDMI de hotplug, rollback de CommitVidPn, cursor por hardware y asignadores de rangos libres.',
    link: '/gaming/arquitectura-gpu-xddm-wddm'
  },
  {
    id: 'dwm-compositor',
    name: 'DWM & Compositor de Escritorio (milcore / dwmapi)',
    shortName: 'DWM & Compositor',
    status: 'experimental',
    progress: 55,
    category: 'dwm',
    kernel: 'NT 6.x',
    modules: ['win32ss/dwm/milcore/core/compositor/', 'dll/win32/dwmapi/', 'drivers/wddm/dxgkrnl/dxgcompositor.c'],
    description: 'Puertas G2, G3 y G4 cerradas en GT 710 real: superficies compartidas por HWND, modo experimental A/B y escena persistente con z-order.',
    workingNow: [
      'Puerta G2 cerrada (1 dic): composición VRAM → STAGINGSURFACE → compositor → primary con dos apps OpenGL, clipping, z-order y pantalla completa',
      'Puerta G3 cerrada (2 dic): superficies compartidas reales por HWND (DwmpDxGet/UpdateWindowSharedSurface con ABI ret 0x20/0x18), concurrencia, resize y muerte anormal',
      'Puerta G4 cerrada (2 dic): DWM experimental con OFF predeterminado (dwmtest --on) y fallback probado OFF→ON→OFF y ON→fallo→OFF en GT 710',
      'Escena persistente con z-order + HRGN clipping y despacho IOCTL_DXGKRNL_COMPOSITOR_PRESENT con acks de secuencia (2–3 dic, HEAD)'
    ],
    recentChanges: [
      'Arbitraje de scanout DWM: escena como única fuente activa, acks solo tras FrameReady y dimensiones de escena en Present (3 dic, b1b3bc02e2f)',
      'Registro de IOCTL_DXGKRNL_COMPOSITOR_PRESENT y publicación de ComposedSequence/ComposedCount en escena separada (3 dic, b18ec816335)',
      'Composición de escena persistente combinando escritorio GDI real + ventanas OpenGL en z-order (2 dic, 5f41e4f17b0)'
    ],
    activeWork: 'Validación visual en GT 710 de dwm-scene4.iso, avance hacia P6 (validación de apps) y P7/G7 (composición 100% GPU sin copia CPU por frame, manteniendo flip para G8).',
    link: '/gaming/dwm-compositor'
  },
  {
    id: 'opengl-dx-vk',
    name: 'OpenGL ICD (nvoglv32), Mesa, DirectX & Vulkan',
    shortName: 'OpenGL / DX / Vk',
    status: 'alpha',
    progress: 50,
    category: 'gpu',
    kernel: 'NT 6.x',
    modules: ['dll/opengl/opengl32/', 'boot/bootdata/livecd/nvoglv32.dll', 'dll/directx/wine/', 'dll/vulkan/wddm_icd/'],
    description: 'Los programas 3D ya abren, renderizan y presentan directamente por OpenGL hardware (nvoglv32.dll) en GT 710; Mesa LLVMpipe como respaldo selectivo; WineD3D y Vulkan.',
    workingNow: [
      'Los programas 3D ya abren y presentan directamente a través de OpenGL hardware: nvoglv32.dll carga vía KMTQAITYPE_UMOPENGLINFO y acelera GPU Caps Viewer y NvStereoUtilityOGL en GT 710 real',
      '61 de 77 funciones D3DKMT* exportadas en gdi32.dll; conversión a coordenadas cliente (Wnd->rcClient) con 442–1265 Present -> 0x0',
      'Mesa LLVMpipe integrado como fallback opcional sin bloquear ICDs hardware y excluido automáticamente en navegadores Chromium',
      'WineD3D sin popup modal bloqueante "Needs OpenGL 2.0" y esqueleto ICD Vulkan en dll/vulkan/wddm_icd/'
    ],
    recentChanges: [
      'Primer renderizado y presentación OpenGL 3D real en GT 710 física con nvoglv32.dll (1 dic)',
      'Instrumentación de __wglImpCreateDc / NVOpenGLPbuffer para aislar el crash de cierre 0x9c0 en GPU Caps Viewer (2 dic)',
      'Empaquetado oficial de nvoglv32.dll en bootcd-release-con-nvidia (29 nov)'
    ],
    activeWork: 'Cerrar crash de teardown nvoglv32+0xa0820c (0x9c0) y Render 0xc00000e8 (ST_VA_UPDATE), completar los 25 exports D3DKMT* de D3D11 e integrar nvd3dum.dll sobre WDDM.',
    link: '/gaming/opengl-mesa'
  },
  {
    id: 'audio-hda',
    name: 'Audio (HDAudio, WaveRT, WASAPI, FFmpeg LGPL)',
    shortName: 'Audio & WASAPI',
    status: 'usable',
    progress: 80,
    category: 'audio',
    kernel: 'Dual',
    modules: ['drivers/wdm/audio/hdaudbus/', 'drivers/wdm/audio/backpln/portcls/', 'dll/win32/mmdevapi/', 'sdk/lib/drivers/sound/mmixer/'],
    description: 'Audio limpio confirmado en PC real (Intel H81 + Realtek ALC662), WASAPI shared-mode sin cortes en YouTube y FFmpeg 8.1.1 LGPL.',
    workingNow: [
      'RTKVHDA.sys arranca sin Código 10 en Realtek ALC662 y reproduce audio del sistema y Chrome/YouTube completamente limpio sin distorsión ni clics',
      'CPortPinWaveRT completo en portcls.sys y 6 fixes de coherencia DMA Intel HDA (No-Snoop, MmNonCached, SD_LPIBA, BlockAlign, clflush)',
      'WASAPI shared-mode (IAudioClient + IMMDeviceEnumerator) sobre waveOut: 36.41 s continuos con 0.000% dropouts en Web Audio + Canvas',
      'FFmpeg 8.1.1 LGPL reproducible (5 DLLs, Nt6AudioFfmpeg 14/14) y AC97 verificado (Nt6AudioWave 8/8)'
    ],
    recentChanges: [
      'Corrección de 6 bugs de coherencia DMA Intel H81/ALC662 que eliminaron toda distorsión en hardware real (28 nov, af4896d0fda)',
      'Alineación de temporización WASAPI/WaveRT con timeBeginPeriod(1) y reloj QPC monotónico para YouTube (27 nov)'
    ],
    activeWork: 'Driver de función genérico open-source hdaudio.sys para codecs no Realtek (incluido QEMU intel-hda), corrección de msacm32 detach en dsound_winetest y WASAPI modo exclusivo.',
    link: '/gaming/audio-multimedia'
  },
  {
    id: 'network-ndis6',
    name: 'Red (NDIS 6.0, TCP/IP, AFD, Winsock, Realtek)',
    shortName: 'Red & NDIS 6',
    status: 'usable',
    progress: 78,
    category: 'network',
    kernel: 'Dual',
    modules: ['drivers/network/ndis/ndis/ndis6.c', 'drivers/network/tcpip/', 'drivers/network/afd/', 'dll/win32/ws2_32/', 'dll/win32/iphlpapi/'],
    description: 'Modelo miniport NDIS 6.0 (35 exports + puente NDIS 5), TLS 1.2 moderno, emulación loopback IPv6 y super-accept AFD.',
    workingNow: [
      'Capa miniport NDIS 6.0 completa (94 KB, 35 exports) validada con e1000n6.sys (DHCP, ARP, ping 4/4 con 0% pérdida) y carga de rtlh86.sys',
      'Internet completo con Schannel TLS 1.2 (AES-GCM + ECDHE + CAs modernas) verificado contra GitHub, Google y 5 servidores de Valve',
      'Emulación de loopback IPv6 sobre IPv4 (::1 ↔ 127.0.0.1), SIO_KEEPALIVE_VALS, SO_UPDATE_ACCEPT_CONTEXT y AfdSuperAccept corregido',
      'Corrección de doble IoFreeMdl en AfdGetSockName, carrera SMP de RefCount en tcpip.sys y filtrado MIB en iphlpapi'
    ],
    recentChanges: [
      'Emulación AF_INET6 loopback, SIO_KEEPALIVE_VALS y fix de máscara de acceso en AfdSuperAccept para Steam WebUI (28 nov)',
      'Corrección de carrera SMP y deadlock al recorrer AddressFileList en tcpip.sys (27 nov)'
    ],
    activeWork: 'Validación completa en hardware real de rtlh86.sys (RTL8168/8111), resolución de timeout en Nt6Ndis6Pnp, investigación de cuelgue ocasional en LibTCPClose y soporte IPv6 nativo.',
    link: '/drivers/red-tcpip'
  },
  {
    id: 'win32-nt6-apis',
    name: 'APIs Win32 NT 6.0–10.0, API Sets & Sandbox',
    shortName: 'Win32 NT6–10',
    status: 'usable',
    progress: 82,
    category: 'usermode',
    kernel: 'NT 6.x',
    modules: ['dll/win32/kernel32/kernel32_vista/', 'dll/win32/kernelbase/', 'dll/win32/shell32/CFileOperation.cpp', 'dll/win32/comdlg32/itemdlg_ros.c', 'sdk/lib/rtl/'],
    description: 'Cobertura superior al 96% de imports de Chrome 158 y SteamCMD: SRWLock, Threadpool multiplexado, IFileOperation, File Dialogs Vista+, wevtapi y ncrypt.',
    workingNow: [
      '23 imports estáticos Win8/10 + delay-loads implementados con semántica real (GetQueuedCompletionStatusEx 74/74, SetProcessMitigationPolicy, PowerRequest, etc.)',
      'Nuevas DLLs: wevtapi.dll (35 exports Evt*) y ncrypt.dll; ECDSA P-256/P-384 real vía mbedtls en bcrypt.dll',
      'IFileOperation (CLSID_FileOperation) y diálogos nativos Vista+ IFileOpenDialog / IFileSaveDialog / IFileDialog2 operativos en Chrome',
      'RtlRegisterWait multiplexado (63 handles/hilo), SRWLock wait-on-address, kernelbase_ros y redirección de API Sets'
    ],
    recentChanges: [
      'Implementación completa de CFileOperation y Common Item Dialogs Vista+ para descargas y selectores de carpetas (28 nov, df6247549da)',
      'Multiplexación de RtlRegisterWait reduciendo hilos del proceso Browser de Chrome de 244 a ~48 (28 nov, ed5cac302a6)',
      'Fix de PE IMAGE_FILE_DLL en lz32.dll, rsabase.dll y softpub.dll y traslado de WaitOnAddress a kernelbase_ros (27–30 nov)'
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
    name: 'Steam (SteamCMD & Cliente Steam x32 GUI)',
    shortName: 'Steam & CLI',
    status: 'alpha',
    progress: 68,
    category: 'apps',
    kernel: 'NT 6.x',
    modules: ['docs/nt6/ETAPA8-STEAM.md', 'tools/nt6/steam/', 'drivers/network/afd/', 'dll/win32/ws2_32/'],
    description: 'SteamCMD 90% usable (descarga depots reales de 67.8 MB); Steam x32 GUI conecta su WebUI/WebSocket y muestra interfaz nativa (50%, pendiente CEF CHECK).',
    workingNow: [
      'SteamCMD se autoactualiza (43.5 MB), inicia sesión contra servidores de Valve y descarga/valida depots completos de juegos (67.8 MB, App 1007)',
      'Steam x32 GUI completa instalación, levanta su transporte local WebUI y acepta conexiones WebSocket (127.0.0.1)',
      'El cliente steam.exe permanece activo y muestra su interfaz nativa (con -noassert y STEAM_ENABLE_SHADER_CACHE_MANAGEMENT=0)'
    ],
    recentChanges: [
      'Emulación IPv6 loopback, SIO_KEEPALIVE_VALS y fix de AfdSuperAccept desbloqueando el WebSocket de Steam WebUI (28 nov)'
    ],
    activeWork: 'Extraer minidump y corregir el CHECK de Chromium 126 en steamwebhelper.exe (STATUS_BREAKPOINT en libcef.dll+0x4C36732) para renderizar tienda/biblioteca CEF completa.',
    link: '/usermode/chrome-steam'
  },
  {
    id: 'games-apps',
    name: 'Juegos & Apps 3D / Multimedia (VLC, Halo, GPU Caps)',
    shortName: 'Juegos & Apps',
    status: 'alpha',
    progress: 48,
    category: 'apps',
    kernel: 'Dual',
    modules: ['dll/opengl/', 'dll/directx/wine/', 'dll/win32/kernelbase/'],
    description: 'GPU Caps Viewer y NvStereoUtilityOGL renderizan 3D real en GT 710 WDDM; VLC 3.0.23 reparado; Halo CE jugable a 60 FPS en XDDM.',
    workingNow: [
      'GPU Caps Viewer / Tessellation y NvStereoUtilityOGL renderizan y presentan 3D por hardware sobre WDDM NVIDIA GT 710 en cualquier orden',
      'VLC 3.0.23 reparado del crash de arranque en libvlccore.dll (WaitOnAddress movido a kernelbase_ros)',
      'Halo Combat Evolved verificado a 30–60 FPS con salida limpia y restauración de resolución en el camino XDDM 353.62'
    ],
    recentChanges: [
      'Validación de renderizado simultáneo de GPU Caps Viewer + NvStereoUtilityOGL con clipping, movimiento y pantalla completa (1 dic)',
      'Fix de arranque para VLC 3.0.23 (27 nov, 99c1e8f51d7)'
    ],
    activeWork: 'Puerta G6: cerrar crash de teardown 0x9c0 en GPU Caps, probar estabilidad sostenida de 30 s sin fugas de handles y validar Halo CE y más juegos 3D directamente sobre WDDM 365.19.',
    link: '/dashboard/compatibilidad'
  },
  {
    id: 'boot-ui-branding',
    name: 'Arranque, Tema Caelum, Marca 1.0.0 & Instalador',
    shortName: 'UI, Tema & Boot',
    status: 'stable',
    progress: 85,
    category: 'ui',
    kernel: 'Dual',
    modules: ['media/themes/Caelum/', 'ntoskrnl/inbv/bootanim.c', 'sdk/include/reactos/version.cmake', 'boot/bootdata/'],
    description: 'Identidad ReactOS Gaming 1.0.0 en 645 archivos, tema visual Caelum estilo Windows 7 y animación de arranque RLE4 con ventilador GPU + 16 LEDs PCIe.',
    workingNow: [
      'Versión 1.0.0 y nombre visible ReactOS Gaming integrados en 645 archivos (194 archivos de idioma) con logos e iconos propios',
      'Tema visual predeterminado Caelum (.msstyles estilo Windows 7 Basic) verificado entre reinicios',
      'Animación de arranque RLE4 (ventilador GPU rotativo + 16 LEDs POST PCIe) con 0 s de penalización (23.0 s vs 23.5 s)',
      'ISOs Release automatizadas con y sin driver NVIDIA/Realtek, rshell.dll empaquetado y KnownDlls corregidos'
    ],
    recentChanges: [
      'Corrección de bandera PE IMAGE_FILE_DLL en lz32/rsabase/softpub eliminando el fatal 0xc000021a en smss (30 nov)',
      'Renovación completa de marca a ReactOS Gaming 1.0.0 (26 nov)'
    ],
    activeWork: 'Añadir controles comunes propios en Caelum, registrar Caelum en el selector del instalador y cerrar el bloqueo de reinicio en "Flushing cache" (PoStartNextPowerIrp).',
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
