export const hardware = {
  motherboard: {
    name: 'BIOSTAR H81MHV3 (Intel H81 Lynx Point)',
    status: 'usable',
    notes: 'ACPI SMP de 4 hilos + AHCI DMA de 64 bits + instalación multiprocesador funcionando en placa física real.'
  },
  cpu: {
    name: 'Intel Core i3-4170 (Haswell)',
    cores: 2,
    threads: 4,
    status: 'beta',
    notes: 'ACPI SMP de 4 hilos confirmado con halmacpi.dll + ntkrnlmp.exe hasta escritorio completo, Chrome multipestaña y PAT Write-Combining sincronizado por IPI.'
  },
  gpu: {
    name: 'NVIDIA GeForce GT 710 (Kepler GK208)',
    vendorId: '10de',
    deviceId: '128b',
    driver: 'nvlddmkm.sys 365.19 + nvoglv32.dll (WDDM 1.3)',
    status: 'beta',
    notes: 'Escritorio 100% por GPU (SHADOWSURFACE Blit), cambio de resolución en vivo 100% cerrado, cursor por hardware WDDM, reciclaje de VRAM/apertura, Steam 2026 GUI (25–60 FPS) y programas 3D OpenGL hardware.'
  },
  network: {
    name: 'Realtek RTL8136 / RTL8168 Ethernet',
    vendorId: '10ec',
    deviceId: '8136 / 8168',
    driver: 'rtlh86.sys (NDIS 6.0) / e1000n6 (QEMU)',
    status: 'beta',
    notes: 'Capa NDIS 6.0 (35 exports + puente NDIS 5) validada con e1000n6 (DHCP/ARP/ping 0% pérdida) y carga de rtlh86.sys; validación completa con netrtlh86.inf en curso.'
  },
  audio: {
    name: 'Realtek ALC662 HD Audio',
    vendorId: '10ec',
    deviceId: '0662',
    driver: 'RTKVHDA.sys + hdaudbus.sys + portcls WaveRT',
    status: 'usable',
    notes: 'Confirmado limpio en PC físico tras 6 fixes de coherencia DMA Intel H81 (No-Snoop, MmNonCached, SD_LPIBA, BlockAlign, clflush): audio del sistema y Chrome/YouTube sin distorsión ni clics.'
  },
  ram: {
    maxSupported: '4 GB (x86 / PAE)',
    current: '3,556 MB utilizables',
    status: 'usable'
  },
  storage: {
    types: ['FAT32', 'Btrfs RW (>4 GiB · SSE4.2 · BOOT_START)', 'NTFS', 'Ext2/3/4', 'ATA/IDE', 'AHCI DMA 64-bit', 'NVMe'],
    status: 'usable'
  },
  usb: {
    versions: ['UHCI (USB 1.1)', 'OHCI (USB 1.1)', 'EHCI (USB 2.0)'],
    status: 'beta',
    notes: 'Teclado, ratón y unidades USB 2.0 con hot-plug corregido (sin deadlocks ni STALL EHCI); xHCI / USB 3.0 pendiente para v1.2.0.'
  }
}

export const hardwareStatus = {
  stable: { label: 'Stable', class: 'badge-stable' },
  usable: { label: 'Usable', class: 'badge-usable' },
  beta: { label: 'Beta', class: 'badge-beta' },
  alpha: { label: 'Alpha', class: 'badge-alpha' },
  experimental: { label: 'Experimental', class: 'badge-experimental' },
  planned: { label: 'Planeado', class: 'badge-planned' }
}
