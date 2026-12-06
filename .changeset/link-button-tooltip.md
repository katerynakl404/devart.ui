---
'@devart/ui-react': minor
---

`LinkButton` takes `tooltip` and `tooltipSide`, and a refused link can now say why it is off.

It was the one control in the library that did not go through `disabledProps(disabled, hasTooltip)`: it had no `tooltip` prop and hardcoded the native `disabled` on the `<button>` it renders without `href`. `Button`, `IconButton` and `Switch` all use that helper, for the reason written into its own JSDoc — a natively disabled button takes no hover and no focus, so its tooltip would never open.

The props are spelled as `Button`'s. With a tooltip a disabled `LinkButton` is soft-disabled instead: `aria-disabled`, reachable by Tab, its click swallowed. Without one it keeps the native attribute and nothing moves. The `<a>` and `asChild` branches are untouched — an anchor has no native `disabled` and already carried that shape, so a tooltip opened on it as it was (§206).
