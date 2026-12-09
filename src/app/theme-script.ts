/**
 * Runs before the page paints so a saved theme never flashes the wrong colors.
 * Keep it tiny and dependency-free: it is inlined into every page.
 */
export const themeScript = `try{var t=localStorage.getItem("stayin:theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
