export const compatibility = [
  {
    name: 'Google Chrome 158',
    version: '158.0.8127.89',
    category: 'Navegador',
    status: 'usable',
    kernel: 'NT 6.x',
    fps: '17–30 FPS',
    notes: 'Instalador oficial sin hacks, sandbox 100% activo, navegación HTTPS (GitHub, YouTube, Wikipedia), multipestaña SMP estable en 4 núcleos, audio YouTube sin cortes y descargas + diálogos nativos funcionando.'
  },
  {
    name: 'GPU Caps Viewer (OpenGL / Tessellation)',
    version: '1.56',
    category: 'Benchmark 3D',
    status: 'beta',
    kernel: 'NT 6.x',
    fps: 'Hardware GT 710',
    notes: 'Renderiza y presenta el triángulo 3D y matrices directamente en la NVIDIA GT 710 vía WDDM + nvoglv32.dll (1,265 Present -> 0x0), con clipping, movimiento, resize y pantalla completa. Pendiente crash de cierre 0x9c0 (P5).'
  },
  {
    name: 'NvStereoUtilityOGL',
    version: '1.0',
    category: 'Demo OpenGL',
    status: 'beta',
    kernel: 'NT 6.x',
    fps: 'Hardware GT 710',
    notes: 'Renderiza 3D en GT 710 física en cualquier orden junto a GPU Caps Viewer tras separar caché primary por dispositivo; validado también con recorte GDI/OpenGL y compositor G2.'
  },
  {
    name: 'SteamCMD',
    version: 'Actual (2026)',
    category: 'Plataforma / CLI',
    status: 'usable',
    kernel: 'NT 6.x',
    fps: 'N/A',
    notes: 'Autoactualización real (43.5 MB), TLS 1.2 + WebSocket contra servidores Valve, login anónimo y descarga íntegra de depot de juego (67.8 MB, App 1007).'
  },
  {
    name: 'Steam 2026 (Cliente GUI x32)',
    version: '2026 (Actual)',
    category: 'Plataforma Gaming',
    status: 'beta',
    kernel: 'NT 6.x',
    fps: '25–60 FPS (GT 710)',
    notes: 'Operativo de extremo a extremo en GT 710 real: inicio de sesión, chat de amigos, tienda/portada, noticias y biblioteca completa sin parches en el binario (AFD >8 KB, WSPDisconnectEx, uxtheme Dark Mode, VadDevicePhysicalMemory y WineD3D GDI fallback). Compatible con particiones Btrfs (D:) para juegos >4 GiB.'
  },
  {
    name: 'VLC Media Player',
    version: '3.0.23',
    category: 'Multimedia',
    status: 'usable',
    kernel: 'NT 6.x',
    fps: 'N/A',
    notes: 'Corregido crash de arranque en libvlccore.dll (0xc0000005) moviendo WaitOnAddress a kernelbase_ros.dll (27 nov).'
  },
  {
    name: 'Halo Combat Evolved',
    version: '1.0',
    category: 'Juego 3D',
    status: 'usable',
    kernel: 'Dual',
    fps: '30–60 FPS',
    notes: 'Campaña jugable en 3D con salida limpia y restauración de resolución 1366×768 sobre XDDM 353.62. Pendiente validación en la nueva pila WDDM 365.19 (Puerta G6).'
  },
  {
    name: 'dwmtest / dwmsharetest',
    version: 'Suite NT6',
    category: 'Compositor DWM',
    status: 'beta',
    kernel: 'NT 6.x',
    fps: '30–60 Hz',
    notes: 'Cierran Puertas G2 (compositor staging NVIDIA), G3 (superficies compartidas por HWND, concurrencia, resize y muerte anormal) y G4 (toggle experimental A/B) en GT 710 real.'
  },
  {
    name: 'YouTube / Web Audio + Canvas',
    version: 'Chrome 158',
    category: 'Multimedia Web',
    status: 'usable',
    kernel: 'NT 6.x',
    fps: '19–30 FPS',
    notes: 'Audio limpio confirmado en hardware real ALC662 y 36.41 s continuos con 0.000% dropouts en pruebas WASAPI/WaveRT.'
  },
  {
    name: 'CPU-Z',
    version: '2.07',
    category: 'Diagnóstico',
    status: 'usable',
    kernel: 'NT 6.x',
    fps: 'N/A',
    notes: 'Arranca y carga su controlador kernel correctamente.'
  },
  {
    name: 'GPU-Z',
    version: '0.8.0 / 2.72',
    category: 'Diagnóstico',
    status: 'alpha',
    kernel: 'NT 6.x',
    fps: 'N/A',
    notes: 'Detecta GT 710 y carga con manifiesto v6 comctl32; el driver kernel requiere terminador NUL en RegistryPath (D80).'
  },
  {
    name: 'Suite de Regresión NT6 (dxgkrnl / ksecdd / IOCP)',
    version: 'HEAD ec4dc1cf25d',
    category: 'Pruebas Kernel',
    status: 'stable',
    kernel: 'Dual',
    fps: 'N/A',
    notes: 'SMP 4 smoke PASS (23.0 s), WDDM dxgkrnl 271/271 (0 fallos), KsecBCrypt 104/104, GetQueuedCompletionStatusEx 74/74, Nt6AudioFfmpeg 14/14, Nt6AudioWave 8/8, Nt6AppV6 12/12.'
  },
  {
    name: 'GTA San Andreas',
    version: '1.0',
    category: 'Juego 3D',
    status: 'experimental',
    kernel: 'NT 6.x',
    fps: 'En pruebas',
    notes: 'Validación de salida y teardown pendiente de reevaluación sobre el nuevo camino WDDM NVIDIA 365.19.'
  }
]

export const getStatusBadge = (status) => {
  const map = {
    stable: { label: 'Stable', class: 'badge-stable' },
    usable: { label: 'Usable', class: 'badge-usable' },
    beta: { label: 'Beta', class: 'badge-beta' },
    alpha: { label: 'Alpha', class: 'badge-alpha' },
    experimental: { label: 'Experimental', class: 'badge-experimental' },
    blocked: { label: 'Bloqueado', class: 'badge-blocked' }
  }
  return map[status] || { label: status, class: 'badge-wip' }
}
