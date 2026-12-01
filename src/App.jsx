import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Home from './components/Home';
import ProjectDetail from './components/ProjectDetail';
import { getProjectRoute } from './utils/projectRoute';

function preventImageContextMenu(event) {
  const { target } = event;
  if (target instanceof HTMLImageElement || target instanceof HTMLCanvasElement) {
    event.preventDefault();
  }
}

function App() {
  const isProjectDetail = getProjectRoute() !== null;

  return (
    <ThemeProvider>
      <LanguageProvider>
        <main
          className="min-h-screen bg-[#020303] text-white selection:bg-emerald-500 selection:text-black"
          onContextMenu={preventImageContextMenu}
        >
          {isProjectDetail ? <ProjectDetail /> : <Home />}
        </main>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
