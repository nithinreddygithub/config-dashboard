import React from 'react';
import { Grid, Box, Toolbar } from '@mui/material';
import { DashboardConfig } from '../types/dashboard';
import WidgetRenderer from './WidgetRenderer';

interface DashboardRendererProps {
  config: DashboardConfig;
}

const DashboardRenderer: React.FC<DashboardRendererProps> = ({ config }) => {


  return (
    <Box>
      <Toolbar />
      <Box sx={{ p: 3 }}>
        <Box sx={{ mb: 3 }}>
          <h1 style={{ margin: 0 }}>{config.title}</h1>
        </Box>
        <Grid container spacing={2}>
          {config.widgets.map((widget, index) => (
            <WidgetRenderer key={index} widget={widget} />
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default DashboardRenderer;

