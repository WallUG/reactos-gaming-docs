# APIs Win32 NT 6.0–10.0, API Sets y Sincronización

<StatusBadge status="usable" /> **Avance estimado: 82%** · Cobertura superior al 96% de imports estáticos y delay-load de Google Chrome 158, SteamCMD y VLC 3.0.23

ReactOS Gaming amplía el espacio de usuario clásico de NT 5.2 con una capa completa de APIs Vista / Windows 7 / Windows 8 / Windows 10 repartida entre `kernel32_vista`, `kernelbase_ros`, `ntdll`, `user32_vista`, `shell32`, `comdlg32`, `wevtapi`, `ncrypt` y `bcrypt`.

---

## APIs y Subsistemas Clave Implementados

| Área | Módulos | Implementaciones reales verificadas |
|---|---|---|
| **Kernel32 / KernelBase Vista–10** | `dll/win32/kernel32/kernel32_vista/`, `dll/win32/kernelbase/` | 23 imports estáticos de Chrome 158 (`GetCurrentThreadStackLimits`, `SetProcessMitigationPolicy`, `PowerCreateRequest`/`SetRequest`/`ClearRequest`, `ResolveLocaleName`, `SetDefaultDllDirectories`, `GetQueuedCompletionStatusEx` **74/74**, `QueryProcessCycleTime`, `QueryThreadCycleTime`, `QueryInterruptTime[Precise]`, `CompareObjectHandles`, `CancelIoEx`, `CreateRemoteThreadEx`, `WaitOnAddress`/`WakeByAddress*` en `kernelbase_ros` reparando VLC 3.0.23). |
| **Sincronización y Threadpool** | `sdk/lib/rtl/` (`srw.c`, `condvar.c`, `threadpool.c`) | `SRWLock` wait-on-address (liberación sin lock y `TryAcquireSRWLockShared` corregido), `ConditionVariable` SMP-safe sin lost-wakeup, **`RtlRegisterWait` multiplexado** (63 handles por hilo; Chrome Browser pasó de 244 a ~48 hilos). `kernel32_winetest sync` supera 9.3M de comprobaciones con 0 fallos. |
| **ETW & Criptografía Userland** | `dll/win32/wevtapi/`, `ncrypt/`, `bcrypt/` | Nueva `wevtapi.dll` (35 exports `Evt*`), nueva `ncrypt.dll` (CNG key storage), `CloseTrace`, y verificación real **ECDSA P-256/P-384** vía `mbedtls` en `bcrypt.dll` (`b6b86cf9b55`). |
| **API Sets, AppCompat & Loader** | `sdk/lib/apisets/`, `dll/appcompat/apphelp/`, `dll/ntdll/` | Redirección `kernelbase.dll` → `kernelbase_ros.dll`, activación del manifiesto más alto (`Nt6AppV6` **12/12**), `Win10RTMVersionLie` cubriendo `VerifyVersionInfoA/W` y `RtlVerifyVersionInfo`, y fix de bandera PE `IMAGE_FILE_DLL` en `lz32.dll`, `rsabase.dll` y `softpub.dll`. |
| **COM / RPC / DPI / Sandbox** | `dll/win32/combase/`, `user32_vista/`, `userenv/` | Marshaling `VT_LPWSTR` en `oleaut32`/typelib, fix de spin al 100% CPU en `rpc_get_local_class_object`, `SetProcessDpiAwareness`, `GetSystemMetricsForDpi`, `DeriveAppContainerSidFromAppContainerName`, `SHGetPropertyStoreForWindow` y `NetGetAadJoinInformation`. |

---

## Pendientes Conocidos

- `taskschd.dll` (`CLSID_TaskScheduler` 2.0) ausente (no fatal para GoogleUpdater).
- Atributos de `CreateProcess` con `EXTENDED_STARTUPINFO_PRESENT` parseados parcialmente.
- `AppContainerRegisterSid` devuelve `E_NOTIMPL`; `NtOpenKeyEx` con `OpenOptions` distinto de cero pendiente; `RtlFlsAlloc` en `ntdll`.
