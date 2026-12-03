# Audio y Multimedia (HDAudio, WaveRT, WASAPI y FFmpeg LGPL)

<StatusBadge status="usable" /> **Avance estimado: 80%** · Confirmado limpio en hardware físico **Intel H81 + Realtek ALC662** y con **0.000% dropouts** en WASAPI/YouTube

---

## Arquitectura Completa de Audio

```
Chrome / YouTube / Juegos modernos           Apps Win32 / DirectSound
            │                                            │
   mmdevapi.dll (WASAPI shared)              winmm.dll / dsound.dll
            │                                            │
            └──────────────────► wdmaud.drv ◄────────────┘
                                     │
                           mmixer / wdmaud.sys
                                     │
                    portcls.sys (WaveRT + WaveCyclic)
                          ┌──────────┴──────────┐
                hdaudbus.sys + RTKVHDA.sys    ac97.sys (QEMU)
                          │
            Hardware Realtek ALC662 (Intel H81)
```

---

## Hitos Verificados

### 1. Hardware Real Intel H81 + Realtek ALC662 (`RTKVHDA.sys`) — <StatusBadge status="usable" />
- **Sin Código 10 ni spam PnP:** gracias a las 12 APIs CNG de `ksecdd.sys` (`104/104` kmtests) y la implementación completa de `CPortPinWaveRT` (`port_wavert.cpp`, `pin_wavert.cpp`, `filter_wavert.cpp`, `port_wavertstream.cpp`), `RTKVHDA.sys` inicializa limpiamente.
- **6 fixes críticos de coherencia DMA (28 nov 2026, `af4896d0fda`):**
  1. Corrección de `pci_write_cfg_dword` en `hdaudbus.sys`.
  2. Configuración de `TCSEL` y desactivación de PCIe No-Snoop (`DEVC.NSNPEN`) en chipsets Intel pre-Skylake.
  3. Asignación `MmNonCached` para buffers CORB, RIRB, BDL y `posbuf`.
  4. Lectura de posición hardware vía registro MMIO `SD_LPIBA` en lugar de `posbuf` cacheado.
  5. Alineación de `BlockAlign` y vaciado `clflush` en `portcls` WaveRT.
  6. Limpieza de rutas y deduplicación en `mmixer` / `mmsys.cpl`.
- **Resultado confirmado en PC real:** sonidos del sistema y reproducción de YouTube/Chrome completamente limpios, sin distorsión, chasquidos ni cortes.

### 2. WASAPI Shared-Mode (`mmdevapi.dll`) — <StatusBadge status="usable" />
- `IAudioClient` e `IMMDeviceEnumerator` implementados sobre `waveOut` con periodo de 20 ms, buffer de 80 ms / prefill de 60 ms, reloj `IAudioClock::GetPosition` monotónico por QPC, reutilización de `WAVEHDR`, hilo `TIME_CRITICAL` y conexión de `timeBeginPeriod(1)` a `NtSetTimerResolution` (`154eab0d34e`, `c1f969b886c`).
- **Prueba cuantitativa (`audiorun.py`):** Chrome Web Audio 440 Hz + Canvas durante **36.41 s continuos con 0.000% dropouts** a 19.11 FPS en QEMU.

### 3. FFmpeg 8.1.1 LGPL & AC97 — <StatusBadge status="stable" />
- Script reproducible `tools/nt6/ffmpeg-lgpl.sh` compilando las 5 DLLs LGPL v2.1+ (`avcodec-62`, `avformat-62`, `avutil-60`, `swresample-6`, `swscale-9`), verificado por `Nt6AudioFfmpeg` (**14/14**).
- Reproducción AC97 en QEMU verificada por `Nt6AudioWave` (**8/8**, seno 440 Hz limpio).

---

## Trabajo Pendiente

- Desarrollar o integrar un driver de función genérico open-source `hdaudio.sys` para codecs HD Audio no-Realtek (incluido `intel-hda` en QEMU).
- Resolver un crash de corrupción de heap en `msacm32.dll` detach detectado por `dsound_winetest`.
- Implementar WASAPI en modo exclusivo y enrutamiento completo de endpoints en `AudioSrv`.
