export const dwmGates = [
  { gate: 'G1', title: 'Inventario y causa raíz', status: 'wip', progress: 75, summary: 'P0 completado (inventario de fallos); P5 en curso aislando 0x9c0 (createDc) y ST_VA_UPDATE 0xc00000e8.' },
  { gate: 'G2', title: 'Composición mínima en un monitor', status: 'stable', progress: 100, summary: 'CERRADA (1 dic 2026) en GT 710 real: staging VRAM→CPU, handover, coordenadas locales, clipping, z-order y 2 apps OpenGL.' },
  { gate: 'G3', title: 'Superficies compartidas reales por HWND', status: 'stable', progress: 100, summary: 'CERRADA (2 dic 2026): DwmpDxGet/UpdateWindowSharedSurface con secciones reales, concurrencia, resize y muerte anormal (dwmsharetest PASS).' },
  { gate: 'G4', title: 'DWM experimental con fallback A/B', status: 'stable', progress: 100, summary: 'CERRADA (2 dic 2026): OFF por defecto, dwmtest --on y transiciones OFF→ON→OFF y ON→fallo→OFF validadas en GT 710.' },
  { gate: 'G5', title: 'Cierre de fallos residuales del driver NVIDIA', status: 'wip', progress: 45, summary: '0xc0000008 resuelto por caché primary por dispositivo; drenaje de fences aplicado; restan 0x9c0, ST_VA_UPDATE 0xc00000e8 y MMU/PGRAPH.' },
  { gate: 'G6', title: 'Validación completa de aplicaciones (3D, Chrome, Steam)', status: 'beta', progress: 78, summary: 'Chrome 158, SteamCMD y Steam 2026 GUI (login, chat, tienda, biblioteca a 25–60 FPS) ya funcionan en GT 710 real; GPU Caps y NvStereo renderizan; faltan pruebas de juegos comerciales en Btrfs y 30 s sin fugas.' },
  { gate: 'G7', title: 'Composición DWM 100% GPU (sin staging CPU en el compositor)', status: 'planned', progress: 15, summary: 'La presentación del escritorio directo ya es 100% por GPU (fin del modo híbrido PRAMIN); G7 retira el staging CPU del compositor DWM experimental (sin flip).' },
  { gate: 'G8', title: 'Flip opcional independiente + VSync + activación global', status: 'planned', progress: 15, summary: 'Cursor por hardware y rollback de cambio de resolución ya cerrados; pendientes cola de presents, fences de scanout, VSync y activación global reversible de DWM.' }
]

export const roadmap = [
  {
    version: '1.0.0-alpha',
    title: 'Dual Kernel NT 6.0, Chrome 158, Audio Real y Primer 3D OpenGL en GT 710',
    status: 'stable',
    progress: 100,
    items: [
      { text: 'Dual Kernel NT 5.2 / NT 6.0.6002 SP2 + ACPI SMP 4 hilos en PC real', done: true },
      { text: 'Audio limpio Realtek ALC662 (RTKVHDA + WaveRT + 6 fixes DMA) y WASAPI 0% dropouts', done: true },
      { text: 'Google Chrome 158 oficial con sandbox, 60 Hz, multipestaña SMP, YouTube y descargas', done: true },
      { text: 'SteamCMD descargando depots reales (67.8 MB) y Steam x32 WebUI conectado', done: true },
      { text: 'Presentación del escritorio 100% por GPU (fin del modo híbrido CPU/PRAMIN) vía SHADOWSURFACE Blit NVIDIA', done: true },
      { text: 'Programas 3D abriendo y presentando directamente por OpenGL hardware (nvoglv32.dll, grctx=0x40020004)', done: true },
      { text: 'Puertas DWM G2, G3 y G4 cerradas en hardware real + Identidad ReactOS Gaming 1.0.0 y tema Caelum', done: true }
    ]
  },
  {
    version: '1.0.0-beta',
    title: 'Steam 2026 GUI, Cambio de Resolución 100%, Btrfs para Usuarios y Estabilización P5/G5',
    status: 'wip',
    progress: 82,
    items: [
      { text: 'Cliente Steam 2026 GUI completo (login, chat, tienda, noticias y biblioteca a 25–60 FPS) en GT 710 real', done: true },
      { text: 'Cambio dinámico de resolución WDDM cerrado al 100% + cursor por hardware + reciclaje de VRAM/apertura', done: true },
      { text: 'Btrfs listo para usuarios finales (BOOT_START, SSE4.2, reporte NTFS, fin BugCheck 0xCA) + instalador GUI multi-partición', done: true },
      { text: 'Apagado PnP bottom-up (RTKVHDA/HDAudBus) y hot-plug USB 2.0 sin deadlocks ni asserts', done: true },
      { text: 'Validar juegos Steam >4 GiB en Btrfs (D:) sobre GT 710 WDDM y cerrar teardown 0x9c0 / ST_VA_UPDATE (P5/G5)', done: false },
      { text: 'Validar visualmente escena DWM NT 6.1 reducida y hotplug físico VGA↔HDMI en caliente', done: false }
    ]
  },
  {
    version: '1.1.0',
    title: 'Composición 100% GPU (G7/G8), Direct3D sobre WDDM y Vulkan',
    status: 'planned',
    progress: 15,
    items: [
      { text: 'Eliminar copia CPU por frame en el compositor DWM (Puerta G7) y habilitar Flip + VSync opcional (G8)', done: false },
      { text: 'Completar los 25 exports D3DKMT* de D3D11 (monitored fences / keyed mutexes) e integrar nvd3dum.dll', done: false },
      { text: 'Validar Halo CE y juegos DirectX 9/10/11 sobre WDDM 365.19 + aceleración GPU en Chrome', done: false },
      { text: 'Evolucionar wddm_icd hacia soporte funcional de Vulkan / DXVK y driver genérico hdaudio.sys', done: false }
    ]
  },
  {
    version: '1.2.0',
    title: 'Arquitectura x86-64, USB 3.0 (xHCI) y Seguridad Moderna',
    status: 'planned',
    progress: 5,
    items: [
      { text: 'Compilación y estabilización nativa x86-64 (habilitando drivers y juegos modernos de 64 bits)', done: false },
      { text: 'Soporte de controlador USB 3.0 (xHCI) e interrupciones PCI MSI / MSI-X', done: false },
      { text: 'Soporte IPv6 nativo en la pila TCP/IP y ASLR completo', done: false }
    ]
  }
]

export const roadmapStatus = {
  stable: { label: 'Completado', class: 'badge-stable' },
  wip: { label: 'En Progreso', class: 'badge-wip' },
  alpha: { label: 'Alpha', class: 'badge-alpha' },
  planned: { label: 'Planeado', class: 'badge-planned' }
}
