---
'@devart/ui-react': minor
---

`ActivityTray` — `placement` (`'bottom-end'` default · `'bottom-start'` · `'top-end'` · `'top-start'` · `'inline'`) and `strategy` (`'fixed'` default · `'absolute'`). The tray docks itself in the bottom-right corner of the viewport, 20px in, `z-40`; below `sm` it spans the width, 16px in. A consumer that docked it by hand passes `placement="inline"` to keep its own dock, or drops the wrapper.
