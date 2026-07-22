# BillSwift POS Hardware Setup Guide

## Supported hardware

1. USB barcode scanner
2. Normal printer
3. Thermal printer
4. Customer display screen
5. Cash drawer through vendor command or utility

## Barcode scanner setup

1. Connect scanner by USB
2. Open Notepad
3. Scan one barcode
4. Confirm barcode text appears
5. Confirm scanner sends Enter after scan

In software:

1. Open `Admin -> Hardware Settings`
2. Set `Scanner Submit` to:
   - `Enter` for normal scanners
   - `Enter / Tab` if scanner sends tab-style suffix
3. Turn `Focus Lock` on only if operator needs always-on barcode focus

## Printer setup

1. Install printer in Windows
2. Open `Admin -> Hardware Settings`
3. Set default print mode:
   - `Thermal` for receipt printer
   - `A4` for normal paper printer
4. Open diagnostics and confirm printer is listed

## Customer display setup

1. Connect second monitor
2. In Windows Display Settings, extend display
3. Open `Admin -> Hardware Settings`
4. Enter display bounds:
   - `Display X`
   - `Display Y`
   - `Display Width`
   - `Display Height`
5. Or enable fullscreen if using dedicated customer monitor
6. Click `Save Hardware Settings`
7. Click `Test Customer Display`

Example:

- Main monitor: `1920x1080`
- Second monitor on right side: `X = 1920`, `Y = 0`

## Cash drawer setup

BillSwift POS uses a configurable command hook.

If the drawer vendor gives:

- a utility `.exe`
- a batch file
- a PowerShell command

paste that command into `Cash Drawer Command`.

Then:

1. Enable `Cash Drawer`
2. Click `Test Cash Drawer`
3. If needed, enable `Auto Open On Cash Sale`

## Diagnostics

Open `Admin -> Hardware Settings -> Hardware Diagnostics`

Check:

1. Displays detected
2. Printers detected
3. Backup count visible
4. Customer display open/closed state

## Final onsite test

1. Scan one product
2. Complete one cash sale
3. Print receipt
4. Test backup
5. Test customer display
6. Test cash drawer if configured
