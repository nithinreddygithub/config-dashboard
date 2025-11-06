import { CssBaseline } from '@mui/material';
import { ThemeContextProvider } from './contexts/ThemeContext';
import TopNavbar from './components/TopNavbar';
import DashboardRenderer from './components/DashboardRenderer';
import dashboardConfig from './config/dashboardConfig.json';
import { DashboardConfig } from './types/dashboard';

function App() {
  return (
    <ThemeContextProvider>
      <CssBaseline />
      <TopNavbar title={dashboardConfig.title} />
      <DashboardRenderer config={dashboardConfig as DashboardConfig} />
    </ThemeContextProvider>
  );
}

export default App;

