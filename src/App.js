import { useState, useEffect, useCallback, useMemo } from 'react';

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
  const initialWin = useMemo(() => getWindowFromUrl() || 'welcome', []);
  const [windows, setWindows] = useState({ [initialWin]: true });
  const [stack, setStack] = useState([initialWin]);

  // Bring a window to the top of the z-index stack
  const bringToFront = useCallback((winName) => {
    setStack((prev) => {
      const nextStack = prev.filter((w) => w !== winName);
      nextStack.push(winName);
      return nextStack;
    });
  }, []);

  const updateWindows = useCallback((newWindows, targetActive) => {
    return () => {
      setWindows((prev) => {
        const next = { ...prev, ...newWindows };
        if (!Object.values(next).includes(true)) {
          next.welcome = true;
        }
        return next;
      });

      setStack((prevStack) => {
        let updatedStack = prevStack.filter((w) => newWindows[w] !== false);

        Object.keys(newWindows).forEach((w) => {
          if (newWindows[w] === true && !updatedStack.includes(w)) {
            updatedStack.push(w);
          }
        });

        if (targetActive) {
          updatedStack = updatedStack.filter((w) => w !== targetActive);
          updatedStack.push(targetActive);
        }

        if (updatedStack.length === 0) {
          updatedStack = ['welcome'];
        }

        return updatedStack;
      });
    };
  }, []);

  // Compute the current active (top-most) window
  const activeWindow = stack[stack.length - 1] || 'welcome';

  // Sync active window with URL & title
  useEffect(() => {
    const formattedTitle = activeWindow === 'welcome'
      ? 'Mohamed Wafy | Backend Software Engineer'
      : `Mohamed Wafy | ${activeWindow.charAt(0).toUpperCase() + activeWindow.slice(1)}`;

    document.title = formattedTitle;

    const targetHash = activeWindow === 'welcome' ? '' : `#${activeWindow}`;
    const currentHash = window.location.hash;

    if (currentHash !== targetHash && !(activeWindow === 'welcome' && !currentHash)) {
      window.history.replaceState(null, '', targetHash || window.location.pathname);
    }
  }, [activeWindow]);

  // Listen to browser URL changes (back/forward / manual hash change)
  useEffect(() => {
    const handleUrlChange = () => {
      const win = getWindowFromUrl() || 'welcome';
      setWindows((prev) => ({ ...prev, [win]: true }));
      bringToFront(win);
    };

    window.addEventListener('hashchange', handleUrlChange);
    window.addEventListener('popstate', handleUrlChange);

    return () => {
      window.removeEventListener('hashchange', handleUrlChange);
      window.removeEventListener('popstate', handleUrlChange);
    };
  }, [bringToFront]);

  const getZIndex = (name) => {
    const idx = stack.indexOf(name);
    return idx === -1 ? 1 : 10 + idx;
  };

  return (
    <div style={{ overflowX: 'auto' }}>

      <Welcome
        show={windows.welcome}
        handelClose={updateWindows({ welcome: false })}
        zIndex={getZIndex('welcome')}
        onFocus={() => bringToFront('welcome')}
        buttons={{
          handelNext: updateWindows({ welcome: false, info: true }, 'info')
        }}
      />

      <Info
        show={windows.info}
        handelClose={updateWindows({ info: false })}
        zIndex={getZIndex('info')}
        onFocus={() => bringToFront('info')}
        buttons={{
          handelNext: updateWindows({ info: false, links: true }, 'links'),
          handelNavigate: updateWindows({ info: false, navigate: true }, 'navigate')
        }}
      />

      <Navigate
        show={windows.navigate}
        handelClose={updateWindows({ navigate: false })}
        zIndex={getZIndex('navigate')}
        onFocus={() => bringToFront('navigate')}
        buttons={{
          handelNext: updateWindows({ navigate: false }),
          info: updateWindows({ info: true }, 'info'),
          links: updateWindows({ links: true }, 'links'),
          skills: updateWindows({ skills: true }, 'skills'),
          experience: updateWindows({ experience: true }, 'experience'),
          projects: updateWindows({ projects: true }, 'projects'),
          education: updateWindows({ education: true }, 'education'),
        }}
      />

      <Links
        show={windows.links}
        handelClose={updateWindows({ links: false })}
        zIndex={getZIndex('links')}
        onFocus={() => bringToFront('links')}
        buttons={{
          handelNext: updateWindows({ links: false, skills: true }, 'skills'),
          handelBack: updateWindows({ links: false, info: true }, 'info')
        }}
      />

      <Skills
        show={windows.skills}
        handelClose={updateWindows({ skills: false })}
        zIndex={getZIndex('skills')}
        onFocus={() => bringToFront('skills')}
        buttons={{
          handelNext: updateWindows({ skills: false, experience: true }, 'experience'),
          handelBack: updateWindows({ skills: false, links: true }, 'links')
        }}
      />

      <Experience
        show={windows.experience}
        handelClose={updateWindows({ experience: false })}
        zIndex={getZIndex('experience')}
        onFocus={() => bringToFront('experience')}
        buttons={{
          handelNext: updateWindows({ experience: false, projects: true }, 'projects'),
          handelBack: updateWindows({ experience: false, skills: true }, 'skills')
        }}
      />

      <Projects
        show={windows.projects}
        handelClose={updateWindows({ projects: false })}
        zIndex={getZIndex('projects')}
        onFocus={() => bringToFront('projects')}
        buttons={{
          handelNext: updateWindows({ projects: false, education: true }, 'education'),
          handelBack: updateWindows({ projects: false, experience: true }, 'experience')
        }}
      />

      <Education
        show={windows.education}
        handelClose={updateWindows({ education: false })}
        zIndex={getZIndex('education')}
        onFocus={() => bringToFront('education')}
        buttons={{
          handelNext: updateWindows({ education: false, navigate: true }, 'navigate'),
          handelBack: updateWindows({ education: false, projects: true }, 'projects')
        }}
      />

    </div>
  );
}

export default App;
