import { startExperiment } from './main.js';
startExperiment().catch(error => {
  console.error(error);
  const status = document.querySelector('#status');
  status.hidden = false;
  status.textContent = `Unable to start: ${error.message}`;
});

// F11 toggles fullscreen.
addEventListener('keydown',e=>{
  if(e.key!=='F11'||e.ctrlKey||e.altKey||e.metaKey)return;
  e.preventDefault();
  if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{});
},true);
