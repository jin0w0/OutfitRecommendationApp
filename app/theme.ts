// 화면 모드: 기본 (light) or 다크 모드, chosen in 설정 and kept in this
// browser's localStorage, so it is per device and needs no sign-in. It is
// applied as `data-theme` on <html>, which globals.css and the `dark:`
// classes follow. Without a choice, 기본.
export type Theme = "light" | "dark";

export const THEME_KEY = "theme";

// Run in <head> before the first paint: the saved 화면 모드, if any.
export const APPLY_SAVED_THEME = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
