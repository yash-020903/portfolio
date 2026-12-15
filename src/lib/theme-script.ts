/**
 * Runs synchronously in <head> before first paint, so the correct theme is
 * applied with no flash. Also adds the `js` class that enables scroll reveals.
 */
export const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var p=localStorage.getItem('theme');var dark=window.matchMedia('(prefers-color-scheme: dark)').matches;var t=(p==='light'||p==='dark')?p:(dark?'dark':'light');d.dataset.theme=t;d.dataset.themePref=(p==='light'||p==='dark')?p:'system';d.style.colorScheme=t}catch(e){}})();`;
