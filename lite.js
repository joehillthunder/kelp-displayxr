// "3D lite": stereo renders the scene twice, so on a DisplayXR display we draw less.
// On by default in the DisplayXR Browser (XRDisplayLayer present); force with ?lite=1, disable with ?lite=0.
const q=new URLSearchParams(location.search).get('lite');
export const LITE=q==='1'||(q!=='0'&&typeof window.XRDisplayLayer!=='undefined');
export const lite={
  plants:LITE?.5:1,        // share of the near forest kept
  backdrop:LITE?.5:1,      // share of the distant backdrop kept
  lod:LITE?2:1,            // meshlet LOD threshold in flight (higher = coarser)
  shadowLod:LITE?3:1.5,
  shadowSize:LITE?2048:4096,
};
