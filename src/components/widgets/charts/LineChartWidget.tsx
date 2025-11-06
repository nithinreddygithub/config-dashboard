import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { normalizeChartData, generateChartColors } from '../../../utils/chartUtils';

interface LineChartWidgetProps {
  data: any;
  options?: {
    height?: number;
    showPoints?: boolean;
    showGrid?: boolean;
    showValues?: boolean;
    showLabels?: boolean;
    strokeWidth?: number;
  };
}

const LineChartWidget: React.FC<LineChartWidgetProps> = ({ data, options = {} }) => {
  const theme = useTheme();
  const chartData = normalizeChartData(data);
  const height = options.height || 200;
  const showPoints = options.showPoints !== false;
  const showGrid = options.showGrid !== false;
  const showLabels = options.showLabels !== false;
  const strokeWidth = options.strokeWidth || 2;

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

  const colors = generateChartColors(1, theme);
  const lineColor = colors[0];

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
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
            {data.payload.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Value: {data.value.toLocaleString()}
          </Typography>
        </Box>
      );
    }
    return null;
  };

  return (
    <Box sx={{ height, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={rechartsData}
          margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
        >
          {showGrid && (
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={theme.palette.divider}
            />
          )}
          <XAxis
            dataKey="name"
            tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
            angle={chartData.length > 6 ? -45 : 0}
            textAnchor={chartData.length > 6 ? 'end' : 'middle'}
            height={chartData.length > 6 ? 60 : 30}
            hide={!showLabels}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
            tickFormatter={(value) => value.toLocaleString()}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="value"
            stroke={lineColor}
            fill={lineColor}
            fillOpacity={0.1}
            strokeWidth={strokeWidth}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={lineColor}
            strokeWidth={strokeWidth}
            dot={showPoints ? { r: 4, fill: lineColor, strokeWidth: 2, stroke: theme.palette.background.paper } : false}
            activeDot={showPoints ? { r: 6 } : false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default LineChartWidget;
