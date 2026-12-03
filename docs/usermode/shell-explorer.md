# Shell, Explorer, Tema Caelum y Diálogos Vista+

<StatusBadge status="usable" /> **Avance estimado: 82%** · Tema visual **Caelum**, marca **ReactOS Gaming 1.0.0**, `IFileOperation` y Common Item Dialogs Vista+ operativos en Chrome 158

---

## Experiencia de Escritorio y Tema Caelum

- **Tema predeterminado Caelum (`media/themes/Caelum/`):** estilo visual Windows 7 Basic generado con `tools/nt6/caelum_theme.py` (esquinas redondeadas de 7 px, botones de título brillantes 21×20, barra de tareas oscura, botón de inicio redondo y tipografía Source Sans Pro), persistente entre reinicios.
- **Menú Inicio y `rshell.dll`:** empaquetado e integrado limpiamente en el instalador (`3a8f4d15877`).
- **Identidad visual 1.0.0:** pantalla de bienvenida, propiedades del sistema, logotipos e iconos unificados bajo **ReactOS Gaming 1.0.0**.

---

## Interfaces Shell COM Vista+ (28 Nov 2026, `df6247549da`)

Para desbloquear las **descargas reales y la selección de carpetas/archivos en Google Chrome 158** (y aplicaciones modernas basadas en Chromium/Electron/WinUI), se implementaron y registraron en `hivecls.inf`:

| Interfaz / CLSID | Archivo | Capacidad verificada |
|---|---|---|
| **`IFileOperation` (`CLSID_FileOperation`)** | `dll/win32/shell32/CFileOperation.cpp` | Renombrado, movimiento, copia y eliminación transaccional con callbacks `IFileOperationProgressSink`; resuelve el error *"Comprobar conexión a internet"* / *"Algo salió mal"* al finalizar descargas en Chrome 158 (`httpbin.org` y `codeload.github.com` completan con `state=1`, `interrupt_reason=0`). |
| **`IFileOpenDialog` / `IFileSaveDialog` / `IFileDialog2`** | `dll/win32/comdlg32/itemdlg_ros.c` | Implementación completa de Common Item Dialogs Vista+ (selección de archivos, `FOS_PICKFOLDERS` para elegir carpeta de descargas, filtros de tipo, `IFileDialogCustomize`, `IShellItem`/`IShellItemArray`), validada con `filedlgprobe.exe` (0 fallos) y Chrome 158. |

---

## Pendientes

- Reemplazar los bitmaps heredados de Lunar XP en controles comunes de Caelum y añadir Caelum al selector de temas del instalador.
- Seguir ampliando propiedades de `IShellItem2` y notificaciones de cambios del Shell según lo demanden nuevas apps modernas.
