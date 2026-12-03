import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'ReactOS Gaming 1.0.0 — Documentación Técnica',
  description: 'Portal oficial, línea de tiempo, estado de subsistemas y wiki técnica de ReactOS Gaming (NT 6.0.6002 + WDDM NVIDIA + DWM + Chrome 158 + Steam)',
  lang: 'es-ES',
  base: '/reactos-gaming-docs/',

  head: [
    ['meta', { name: 'theme-color', content: '#0f172a' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap' }]
  ],

  themeConfig: {
    socialLinks: [
      { icon: 'github', link: 'https://github.com/WallUG/reactos-gaming' }
    ],

    editLink: {
      pattern: 'https://github.com/WallUG/reactos-gaming-docs/edit/main/docs/:path',
      text: 'Sugerir cambios en esta página'
    },

    footer: {
      message: 'Documentación de ReactOS Gaming 1.0.0 (rama feat/nt6-integration) — Licencia GPL-2.0-only.',
      copyright: 'Copyright © 2026 ReactOS Gaming'
    },

    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Línea de Tiempo', link: '/dashboard/linea-tiempo' },
      { text: 'Estado de Sistemas', link: '/dashboard/estado-sistemas' },
      { text: 'Mapa del Sistema', link: '/mapa-sistema' },
      { text: 'Compatibilidad', link: '/dashboard/compatibilidad' },
      { text: 'Hardware', link: '/dashboard/hardware' },
      { text: 'Compilar', link: '/dev/construir-inicio-a-fin' },
      { text: 'Roadmap', link: '/dashboard/roadmap' }
    ],

    sidebar: {
      '/': [
        {
          text: 'Portal, Progreso e Hitos',
          items: [
            { text: 'Inicio y Resumen Ejecutivo', link: '/' },
            { text: 'Línea de Tiempo e Hitos', link: '/dashboard/linea-tiempo' },
            { text: 'Estado de Sistemas y Módulos', link: '/dashboard/estado-sistemas' },
            { text: 'Mapa Interactivo del Sistema', link: '/mapa-sistema' },
            { text: 'Soporte de Hardware Real', link: '/dashboard/hardware' },
            { text: 'Matriz de Compatibilidad', link: '/dashboard/compatibilidad' },
            { text: 'Hoja de Ruta y Puertas G1–G8', link: '/dashboard/roadmap' }
          ]
        },
        {
          text: 'Subsistema Gráfico, WDDM, DWM y Gaming',
          items: [
            { text: 'Arquitectura GPU: XDDM vs WDDM NVIDIA', link: '/gaming/arquitectura-gpu-xddm-wddm' },
            { text: 'DWM, Compositor y Escena Persistente', link: '/gaming/dwm-compositor' },
            { text: 'OpenGL ICD (nvoglv32) y Mesa LLVMpipe', link: '/gaming/opengl-mesa' },
            { text: 'win32k, GDI, CDD y Presentación', link: '/gaming/win32k-gdi-user' },
            { text: 'DirectX Core y WineD3D', link: '/gaming/directx-core' },
            { text: 'Vulkan y DXVK', link: '/gaming/vulkan-dxvk' },
            { text: 'Audio (HDAudio, WaveRT, WASAPI, FFmpeg)', link: '/gaming/audio-multimedia' },
            { text: 'Input y Gamepads', link: '/gaming/input-gamepads' },
            { text: 'Optimizaciones Gaming', link: '/gaming/optimizaciones-gaming' },
            { text: 'Benchmarks y Mediciones Reales', link: '/gaming/benchmarks' }
          ]
        },
        {
          text: 'Modo Usuario y Aplicaciones Modernas',
          items: [
            { text: 'Chrome 158, Steam y VLC', link: '/usermode/chrome-steam' },
            { text: 'APIs Win32 NT 6.0–10.0 y API Sets', link: '/usermode/win32-apis' },
            { text: 'Shell, Explorer, Caelum y Diálogos Vista+', link: '/usermode/shell-explorer' },
            { text: 'NTDLL, SMSS, CSRSS y Sincronización', link: '/usermode/ntdll-smss-csrss' },
            { text: 'Servicios, Red y Seguridad (CNG/ETW)', link: '/usermode/servicios-red-seguridad' },
            { text: 'Runtimes y Bibliotecas', link: '/usermode/runtimes' },
            { text: 'RAPPS', link: '/usermode/rapps' },
            { text: 'Sincronización con Wine', link: '/usermode/sincronizacion-wine' },
            { text: 'NTVDM y WineVDM', link: '/usermode/ntvdm-winevdm' }
          ]
        },
        {
          text: 'Arquitectura del Núcleo y Arranque',
          items: [
            { text: 'Visión General del Núcleo', link: '/kernel/vision-general' },
            { text: 'Dual Kernel NT 5.2 / NT 6.0.6002', link: '/kernel/dual-kernel-nt52-nt6' },
            { text: 'Multinúcleo ACPI SMP y Mononúcleo UP', link: '/kernel/smp-multinucleo' },
            { text: 'FreeLoader, Arranque y Animación RLE4', link: '/kernel/freeloader-boot' },
            { text: 'HAL — Capa de Abstracción de Hardware', link: '/kernel/hal' },
            { text: 'Gestor de Memoria (Mm) y PAT WC', link: '/kernel/gestor-memoria' },
            { text: 'Procesos e Hilos (Ps)', link: '/kernel/procesos-hilos' },
            { text: 'I/O Manager y PnP (DEVPKEY)', link: '/kernel/gestor-io-pnp' },
            { text: 'Object Manager y Registro', link: '/kernel/gestor-objetos-registro' },
            { text: 'Power Manager (Po)', link: '/kernel/gestor-energia' },
            { text: 'Security Reference Monitor y ASLR', link: '/kernel/seguridad-aslr' },
            { text: 'Cache Manager (Cc)', link: '/kernel/cache-manager' }
          ]
        },
        {
          text: 'Drivers, Red NDIS 6 y Almacenamiento',
          items: [
            { text: 'Red TCP/IP, AFD, Winsock e IPv6 Loopback', link: '/drivers/red-tcpip' },
            { text: 'Drivers de Red NDIS 6.0 (rtlh86 / e1000n6)', link: '/drivers/drivers-red-wifi' },
            { text: 'Almacenamiento (AHCI 64-bit / NVMe)', link: '/drivers/almacenamiento' },
            { text: 'Sistemas de Archivos (FAT32 / Btrfs / NTFS)', link: '/drivers/sistemas-archivos' },
            { text: 'Pila USB (UHCI / OHCI / EHCI)', link: '/drivers/pila-usb' },
            { text: 'Compatibilidad WDM y WDF', link: '/drivers/wdm-compatibilidad' },
            { text: 'Virtualización (QEMU / KVM)', link: '/drivers/virtualizacion' }
          ]
        },
        {
          text: 'Pruebas, Regresión y Depuración',
          items: [
            { text: 'Arnés de Regresión y CI (tools/nt6)', link: '/debug/arnes-regresion-vision-general' },
            { text: 'Ejecutar y Extender el Arnés', link: '/debug/ejecutar-y-extender-arnes' },
            { text: 'Validación de Estructuras y APIs', link: '/debug/validacion-estructuras-apis' },
            { text: 'Validación de Sistemas y Subsistemas', link: '/debug/validacion-sistemas-subsistemas' },
            { text: 'Depuración Kernel (KDBG / WinDbg / GDB)', link: '/debug/depuracion-kernel-windbg-gdb' }
          ]
        },
        {
          text: 'Guía para Desarrolladores',
          items: [
            { text: 'Construir de Inicio a Fin', link: '/dev/construir-inicio-a-fin' },
            { text: 'Empezar Aquí', link: '/dev/empezar-aqui' },
            { text: 'Entorno RosBE', link: '/dev/rosbe-entorno' },
            { text: 'Compilación con CMake / Ninja', link: '/dev/compilacion-cmake' },
            { text: 'Estructura del Código', link: '/dev/estructura-codigo' },
            { text: 'Pruebas y Test Suite', link: '/dev/pruebas-test-suite' },
            { text: 'Guía de Pull Requests', link: '/dev/guia-pull-requests' },
            { text: 'Reportar Bugs', link: '/dev/reportar-bugs' },
            { text: 'Arquitectura x64 y ARM', link: '/dev/arquitectura-x64-arm' },
            { text: 'Glosario Técnico', link: '/dev/glosario-recursos' }
          ]
        }
      ]
    }
  },

  markdown: {
    theme: { light: 'vitesse-light', dark: 'vitesse-dark' },
    lineNumbers: true
  },

  vite: {
    optimizeDeps: {
      include: ['vue']
    }
  }
})
