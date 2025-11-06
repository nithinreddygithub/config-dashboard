import React from 'react';
import { Grid, Box, Alert } from '@mui/material';
import { WidgetConfig } from '../types/dashboard';
import CardWidget from './widgets/CardWidget';
import TableWidget from './widgets/TableWidget';
import ChartWidget from './widgets/ChartWidget';
import { useDataSource } from '../hooks/useDataSource';

// Widget registry that maps widget types to their components
const widgetRegistry: Record<
  string,
  React.ComponentType<{ title: string; data: any; options?: Record<string, any> }>
> = {
  card: CardWidget,
  table: TableWidget,
  chart: ChartWidget,
};

interface WidgetRendererProps {
  widget: WidgetConfig;
  dateRange?: { startDate: Date; endDate: Date };
}

const WidgetRenderer: React.FC<WidgetRendererProps> = ({ widget }) => {
  // Fetch data for this widget
  const { data, loading, error } = useDataSource(widget.dataSource, 500);

  const Widget = widgetRegistry[widget.component];

  if (!Widget) {
    return (
      <Grid item {...(widget.size || { xs: 12 })}>
        <Alert severity="error">
          Unknown widget type: {widget.component}
        </Alert>
      </Grid>
    );
  }

  if (loading) {
    return (
      <Grid item {...(widget.size || { xs: 12 })}>
        <Box sx={{ p: 2, textAlign: 'center' }}>Loading...</Box>
      </Grid>
    );
  }

  if (error) {
    return (
      <Grid item {...(widget.size || { xs: 12 })}>
        <Alert severity="error">{error}</Alert>
      </Grid>
    );
  }

  return (
    <Grid item {...(widget.size || { xs: 12 })}>
      <Widget
        title={widget.title}
        data={data}
        options={widget.options}
      />
    </Grid>
  );
};

export default WidgetRenderer;

