(() => {
 if(location.pathname.startsWith('/admin'))document.documentElement.dataset.adminEntry='true';
 window.ulkaIntroOwnsEntry=true;
 window.ulkaIntroEligible=location.pathname==='/' && performance.getEntriesByType('navigation')[0]?.type!=='back_forward' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(window.ulkaIntroEligible)document.documentElement.dataset.entry='waiting';
})();
