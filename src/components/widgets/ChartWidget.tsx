import React from 'react';
import { Card, CardContent, Typography, Alert } from '@mui/material';
import { WidgetProps } from '../../types/dashboard';
import BarChartWidget from './charts/BarChartWidget';
import PieChartWidget from './charts/PieChartWidget';
import LineChartWidget from './charts/LineChartWidget';

// Routes to the appropriate chart component based on chartType
const ChartWidget: React.FC<WidgetProps> = ({ title, data, options = {} }) => {
  const chartType = options.chartType || 'bar';

  // Map chart types to their components (supports both 'bar' and 'barChart' formats)
  const chartComponents: Record<
    string,
    React.ComponentType<{ data: any; options?: Record<string, any> }>
  > = {
    bar: BarChartWidget,
    barChart: BarChartWidget,
    pie: PieChartWidget,
    pieChart: PieChartWidget,
    line: LineChartWidget,
    lineChart: LineChartWidget,
  };

  const ChartComponent = chartComponents[chartType.toLowerCase()];

  if (!ChartComponent) {
    return (
      <Card sx={{ height: '100%' }}>
        <CardContent>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            {title}
          </Typography>
          <Alert severity="error">
            Unknown chart type: {chartType}. Supported types: bar, pie, line
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          {title}
        </Typography>
        <ChartComponent data={data} options={options} />
      </CardContent>
    </Card>
  );
};

export default ChartWidget;
