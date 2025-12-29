import React, { useState, useEffect } from 'react';
import { Navbar, Wallpaper, Dock, Window, Macintosh, PortfolioFolder, SkillsFolder, ResumeFile, ContactIcon, ClockWidget, MobileLayout, QuoteWidget, WeatherWidget } from "#components";
import { Skills, Projects, Contact, About, Resume, Notes } from "#components/apps";
import { dockApps } from "#constants";

const App = () => {
  const [openApps, setOpenApps] = useState({});
  const [zIndexCounter, setZIndexCounter] = useState(100);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleOpenApp = (id) => {
    if (id === 'home') {
      setOpenApps(prev => {
        const newState = { ...prev };
        Object.keys(newState).forEach(key => newState[key].minimized = true);
        return newState;
      });
      return;
    }

    setZIndexCounter(prev => prev + 1);

    setOpenApps(prev => {
      if (prev[id]) {
        if (prev[id].minimized) {
          return {
            ...prev,
            [id]: { ...prev[id], minimized: false, zIndex: zIndexCounter + 1 }
          };
        }
        return {
          ...prev,
          [id]: { ...prev[id], zIndex: zIndexCounter + 1 }
        };
      }
      return {
        ...prev,
        [id]: { isOpen: true, minimized: false, zIndex: zIndexCounter + 1 }
      };
    });
  };

  const handleCloseApp = (id) => {
    setOpenApps(prev => {
      const newState = { ...prev };
      delete newState[id];
      return newState;
    });
  };

  const handleMinimizeApp = (id) => {
    setOpenApps(prev => ({
      ...prev,
      [id]: { ...prev[id], minimized: true }
    }));
  };

  const handleFocusApp = (id) => {
    setZIndexCounter(prev => prev + 1);
    setOpenApps(prev => ({
      ...prev,
      [id]: { ...prev[id], zIndex: zIndexCounter + 1 }
    }));
  };

  const renderAppContent = (id) => {
    switch (id) {
      case 'terminal': return <Skills />;
      case 'finder': return <Projects />;
      case 'contact': return <Contact />;
      case 'about': return <About />;
      case 'resume': return <Resume />;
      case 'notes': return <Notes />;
      default: return <div className="p-10 flex items-center justify-center text-gray-400">App content not found</div>;
    }
  };

  // Mobile Layout (iOS Style)
  if (isMobile) {
    return (
      <MobileLayout
        openApps={openApps}
        onOpenApp={handleOpenApp}
        onCloseApp={handleCloseApp}
        renderAppContent={renderAppContent}
      />
    );
  }

  // Desktop Layout (MacOS Style)
  return (
    <main className="w-screen h-screen overflow-hidden relative select-none">
      <Navbar onOpenApp={handleOpenApp} />
      <Wallpaper />

      {/* Desktop Widgets & Icons */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Clock Widget */}
        <ClockWidget />
        <QuoteWidget />
        <WeatherWidget />

        <div className="absolute inset-0 pointer-events-auto">
          <Macintosh />
          <PortfolioFolder onClick={handleOpenApp} />
          <SkillsFolder onClick={handleOpenApp} />
          <ResumeFile onClick={handleOpenApp} />
          <ContactIcon onClick={handleOpenApp} />
        </div>
      </div>

      {/* Windows Layer */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {Object.entries(openApps).map(([id, windowState]) => {
          if (!windowState.isOpen || windowState.minimized) return null;
          const appInfo = dockApps.find(app => app.id === id) || { name: 'App' };

          return (
            <div key={id} className="pointer-events-auto">
              <Window
                id={id}
                name={appInfo.name}
                zIndex={windowState.zIndex}
                onClose={() => handleCloseApp(id)}
                onMinimize={() => handleMinimizeApp(id)}
                onFocus={() => handleFocusApp(id)}
              >
                {renderAppContent(id)}
              </Window>
            </div>
          );
        })}
      </div>

      <Dock onOpenApp={handleOpenApp} />
    </main>
  );
}

export default App;
