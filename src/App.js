import { useState, useEffect, useCallback } from 'react';

import Welcome from "./windows/Welcome";
import Info from './windows/Info';
import Navigate from './windows/Navigate';
import Links from './windows/Links';
import Skills from './windows/Skills';
import Experience from './windows/Experience';
import Projects from './windows/Projects';
import Education from './windows/Education';

const VALID_WINDOWS = [
  'welcome',
  'info',
  'links',
  'skills',
  'experience',
  'projects',
  'education',
  'navigate'
];

const getWindowFromUrl = () => {
  if (typeof window === 'undefined') return null;

  // 1. Check hash (e.g. #experience, #/experience)
  const hash = window.location.hash.replace(/^#[/]?/, '').toLowerCase();
  if (VALID_WINDOWS.includes(hash)) {
    return hash;
  }

  // 2. Check query parameter (from 404 redirect, e.g. ?/experience)
  const search = window.location.search.replace(/^\?[/]?/, '').toLowerCase();
  const searchPart = search.split('&')[0].replace(/^p=\/?/, '').replace(/\/$/, '');
  if (VALID_WINDOWS.includes(searchPart)) {
    return searchPart;
  }

  // 3. Check pathname (e.g. /experience or /portfolio/experience)
  const pathParts = window.location.pathname.split('/').filter(Boolean);
  const lastPart = pathParts[pathParts.length - 1]?.toLowerCase();
  if (VALID_WINDOWS.includes(lastPart)) {
    return lastPart;
  }

  return null;
};

function App() {
  const initialWin = getWindowFromUrl() || 'welcome';
  const [windows, setWindows] = useState({ [initialWin]: true });
  const [activeWindow, setActiveWindow] = useState(initialWin);

  const updateWindows = useCallback((newWindows, targetActive) => (
    () => {
      setWindows(o => {
        const nw = { ...o, ...newWindows };
        if (!Object.values(nw).includes(true)) {
          nw.welcome = true;
        }
        return nw;
      });

      if (targetActive) {
        setActiveWindow(targetActive);
      } else {
        const opened = Object.keys(newWindows).find(k => newWindows[k]);
        if (opened) setActiveWindow(opened);
      }
    }
  ), []);

  // Sync active window with URL & title
  useEffect(() => {
    const openWindows = Object.keys(windows).filter(k => windows[k]);
    const current = openWindows.includes(activeWindow) ? activeWindow : (openWindows[0] || 'welcome');

    const formattedTitle = current === 'welcome'
      ? 'Mohamed Wafy | Backend Software Engineer'
      : `Mohamed Wafy | ${current.charAt(0).toUpperCase() + current.slice(1)}`;

    document.title = formattedTitle;

    const targetHash = current === 'welcome' ? '' : `#${current}`;
    const currentHash = window.location.hash;

    if (currentHash !== targetHash && !(current === 'welcome' && !currentHash)) {
      window.history.replaceState(null, '', targetHash || window.location.pathname);
    }
  }, [windows, activeWindow]);

  // Listen to browser URL changes (back/forward / manual hash change)
  useEffect(() => {
    const handleUrlChange = () => {
      const win = getWindowFromUrl() || 'welcome';
      setWindows({ [win]: true });
      setActiveWindow(win);
    };

    window.addEventListener('hashchange', handleUrlChange);
    window.addEventListener('popstate', handleUrlChange);

    return () => {
      window.removeEventListener('hashchange', handleUrlChange);
      window.removeEventListener('popstate', handleUrlChange);
    };
  }, []);

  return (
    <div style={{ overflowX: 'auto' }}>

      <Welcome show={windows.welcome}
        handelClose={updateWindows({ welcome: false })}
        buttons={{
          handelNext: updateWindows({ welcome: false, info: true }, 'info')
        }} />

      <Info show={windows.info}
        handelClose={updateWindows({ info: false })}
        buttons={{
          handelNext: updateWindows({ info: false, links: true }, 'links'),
          handelNavigate: updateWindows({ info: false, navigate: true }, 'navigate')
        }} />

      <Navigate show={windows.navigate}
        handelClose={updateWindows({ navigate: false })}
        buttons={{
          handelNext: updateWindows({ navigate: false }),
          info: updateWindows({ info: true }, 'info'),
          links: updateWindows({ links: true }, 'links'),
          skills: updateWindows({ skills: true }, 'skills'),
          experience: updateWindows({ experience: true }, 'experience'),
          projects: updateWindows({ projects: true }, 'projects'),
          education: updateWindows({ education: true }, 'education'),
        }} />

      <Links show={windows.links}
        handelClose={updateWindows({ links: false })}
        buttons={{
          handelNext: updateWindows({ links: false, skills: true }, 'skills'),
          handelBack: updateWindows({ links: false, info: true }, 'info')
        }} />

      <Skills show={windows.skills}
        handelClose={updateWindows({ skills: false })}
        buttons={{
          handelNext: updateWindows({ skills: false, experience: true }, 'experience'),
          handelBack: updateWindows({ skills: false, links: true }, 'links')
        }} />

      <Experience show={windows.experience}
        handelClose={updateWindows({ experience: false })}
        buttons={{
          handelNext: updateWindows({ experience: false, projects: true }, 'projects'),
          handelBack: updateWindows({ experience: false, skills: true }, 'skills')
        }} />

      <Projects show={windows.projects}
        handelClose={updateWindows({ projects: false })}
        buttons={{
          handelNext: updateWindows({ projects: false, education: true }, 'education'),
          handelBack: updateWindows({ projects: false, experience: true }, 'experience')
        }} />

      <Education show={windows.education}
        handelClose={updateWindows({ education: false })}
        buttons={{
          handelNext: updateWindows({ education: false, navigate: true }, 'navigate'),
          handelBack: updateWindows({ education: false, projects: true }, 'projects')
        }} />

    </div>
  );
}

export default App;
