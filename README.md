# Kelp — DisplayXR 3D build

A copy of [mrdoob's Codevember 2026 / 17 "Kelp"](https://mrdoob.github.io/codevember-2026/17/) (MIT) tuned for
glasses-free 3D displays in the [DisplayXR Browser](https://github.com/DisplayXR/displayxr-browser).
Needs a WebGPU-capable browser; in any other browser it runs as the normal 2D page.

Changes from the original:
- `lite.js`: a "3D lite" mode (thinner forest, coarser meshlet LOD, 2048 shadow map). On by default when
  `XRDisplayLayer` exists (DisplayXR Browser); `?lite=0` turns it off, `?lite=1` forces it.
- F11 toggles fullscreen.
- Page metadata points back to the original.

3D conversion itself comes from the DisplayXR Browser's auto-3D; no stereo code lives in this repo.
Original work © 2026 mrdoob, MIT (see LICENSE).
