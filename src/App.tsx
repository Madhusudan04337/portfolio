/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useCallback } from 'react';
import { Layout } from './components/Layout';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { ProjectDetail } from './components/ProjectDetail';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { AchievementDetail } from './components/AchievementDetail';
import { Contact } from './components/Contact';
import { getProjectBySlug, getAchievementBySlug } from './data';

type SubpageRoute =
  | { kind: 'project'; slug: string }
  | { kind: 'achievement'; slug: string }
  | null;

function parseRoute(pathname: string): SubpageRoute {
  const projectMatch = pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (projectMatch) {
    return { kind: 'project', slug: decodeURIComponent(projectMatch[1]) };
  }
  const achievementMatch = pathname.match(/^\/achievements\/([^/]+)\/?$/);
  if (achievementMatch) {
    return { kind: 'achievement', slug: decodeURIComponent(achievementMatch[1]) };
  }
  return null;
}

export default function App() {
  const [route, setRoute] = useState<SubpageRoute>(() =>
    parseRoute(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToProject = useCallback((slug: string) => {
    const nextUrl = `/projects/${encodeURIComponent(slug)}`;
    if (window.location.pathname !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setRoute({ kind: 'project', slug });
  }, []);

  const navigateToAchievement = useCallback((slug: string) => {
    const nextUrl = `/achievements/${encodeURIComponent(slug)}`;
    if (window.location.pathname !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setRoute({ kind: 'achievement', slug });
  }, []);

  const navigateHome = useCallback((sectionId?: string) => {
    const isSubpage = parseRoute(window.location.pathname) !== null;
    if (isSubpage) {
      window.history.pushState({}, '', sectionId ? `/#${sectionId}` : '/');
      setRoute(null);
    }

    if (sectionId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else if (sectionId === 'hero') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, isSubpage ? 60 : 0);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const activeProject = route?.kind === 'project' ? getProjectBySlug(route.slug) : undefined;
  const activeAchievement = route?.kind === 'achievement' ? getAchievementBySlug(route.slug) : undefined;

  return (
    <Layout onNavigateHome={navigateHome}>
      {activeProject ? (
        <ProjectDetail
          project={activeProject}
          onBack={() => navigateHome('projects')}
          onSelectProject={navigateToProject}
        />
      ) : activeAchievement ? (
        <AchievementDetail
          achievement={activeAchievement}
          onBack={() => navigateHome('achievements')}
          onSelectAchievement={navigateToAchievement}
        />
      ) : (
        <>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects onSelectProject={navigateToProject} />
          <Certifications />
          <div id="achievements">
            <Achievements onSelectAchievement={navigateToAchievement} />
          </div>
          <Contact />
        </>
      )}
    </Layout>
  );
}
