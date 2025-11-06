import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { normalizeChartData, generateChartColors } from '../../../utils/chartUtils';

interface PieChartWidgetProps {
  data: any;
  options?: {
    height?: number;
    showLabels?: boolean;
    showValues?: boolean;
    showLegend?: boolean;
  };
}

const PieChartWidget: React.FC<PieChartWidgetProps> = ({ data, options = {} }) => {
  const theme = useTheme();
  const chartData = normalizeChartData(data);
  const height = options.height || 250;
  const showLabels = options.showLabels !== false;
  const showValues = options.showValues !== false;
  const showLegend = options.showLegend !== false;

  if (!data || chartData.length === 0) {
    return (
      <Box
        sx={{
          height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'text.secondary',
        }}
      >
        No data available
      </Box>
    );
  }

  // Transform data for recharts
  const rechartsData = chartData.map((item) => ({
    name: item.label,
    value: item.value,
  }));

  const colors = generateChartColors(chartData.length, theme);

  // Custom label renderer
  const renderLabel = (entry: any) => {
    if (!showLabels) return null;
    const percentage = ((entry.value / rechartsData.reduce((sum, d) => sum + d.value, 0)) * 100).toFixed(1);
    return showValues ? entry.value.toLocaleString() : `${percentage}%`;
  };

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const total = rechartsData.reduce((sum, d) => sum + d.value, 0);
      const percentage = ((data.value / total) * 100).toFixed(1);
      return (
        <Box
          sx={{
            backgroundColor: theme.palette.mode === 'dark' 
              ? theme.palette.grey[800] 
              : theme.palette.background.paper,
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: 1,
            p: 1,
          }}
        >
          <Typography variant="body2" fontWeight="bold">
            {data.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Value: {data.value.toLocaleString()}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Percentage: {percentage}%
          </Typography>
        </Box>
      );
    }
    return null;
  };

  // Custom legend
  const renderCustomLegend = (props: any) => {
    const { payload } = props;
    if (!showLegend) return null;
    
    return (
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center', mt: 2 }}>
        {payload.map((entry: any, index: number) => {
          const total = rechartsData.reduce((sum, d) => sum + d.value, 0);
          const percentage = ((entry.payload.value / total) * 100).toFixed(1);
          return (
            <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: entry.color,
                }}
              />
              <Typography variant="caption">
                {entry.value} ({percentage}%)
              </Typography>
            </Box>
          );
        })}
      </Box>
    );
  };

  return (
    <Box sx={{ height, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={rechartsData}
            cx="50%"
            cy="50%"
            label={renderLabel}
            labelLine={false}
            outerRadius={Math.min(height * 0.35, 100)}
            fill={colors[0]}
            dataKey="value"
            stroke={theme.palette.background.paper}
            strokeWidth={2}
          >
            {rechartsData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          {showLegend && <Legend content={renderCustomLegend} />}
        </PieChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default PieChartWidget;
