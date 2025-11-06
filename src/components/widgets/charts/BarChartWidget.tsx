import React from 'react';
import { Box, useTheme } from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { normalizeChartData, generateChartColors } from '../../../utils/chartUtils';

interface BarChartWidgetProps {
  data: any;
  options?: {
    height?: number;
    barHeight?: number;
    showValues?: boolean;
    showLabels?: boolean;
    orientation?: 'vertical' | 'horizontal';
  };
}

const BarChartWidget: React.FC<BarChartWidgetProps> = ({ data, options = {} }) => {
  const theme = useTheme();
  const chartData = normalizeChartData(data);
  const height = options.height || 200;
  const showValues = options.showValues !== false;
  const showLabels = options.showLabels !== false;
  const orientation = options.orientation || 'vertical';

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

  // Transform data for recharts (label -> name, value -> value)
  const rechartsData = chartData.map((item) => ({
    name: item.label,
    value: item.value,
  }));

  const colors = generateChartColors(chartData.length, theme);
  const isVertical = orientation === 'vertical';

  return (
    <Box sx={{ height, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={rechartsData}
          layout={isVertical ? undefined : 'vertical'}
          margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
          {isVertical ? (
            <>
              <XAxis
                dataKey="name"
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                angle={chartData.length > 6 ? -45 : 0}
                textAnchor={chartData.length > 6 ? 'end' : 'middle'}
                height={chartData.length > 6 ? 60 : 30}
                hide={!showLabels}
              />
              <YAxis
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                tickFormatter={(value) => value.toLocaleString()}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: theme.palette.mode === 'dark' 
                    ? theme.palette.grey[800] 
                    : theme.palette.background.paper,
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: '4px',
                }}
                formatter={(value: number) => [value.toLocaleString(), 'Value']}
              />
              <Bar
                dataKey="value"
                fill={colors[0]}
                radius={[4, 4, 0, 0]}
                label={showValues ? {
                  position: 'top',
                  formatter: (props: any) => {
                    const { value } = props;
                    return value ? value.toLocaleString() : '';
                  },
                  fill: theme.palette.text.primary,
                  fontSize: 12,
                } : false}
              >
                {rechartsData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Bar>
            </>
          ) : (
            <>
              <XAxis
                type="number"
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                tickFormatter={(value) => value.toLocaleString()}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                width={100}
                hide={!showLabels}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: theme.palette.mode === 'dark' 
                    ? theme.palette.grey[800] 
                    : theme.palette.background.paper,
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: '4px',
                }}
                formatter={(value: number) => [value.toLocaleString(), 'Value']}
              />
              <Bar
                dataKey="value"
                fill={colors[0]}
                radius={[0, 4, 4, 0]}
                label={showValues ? {
                  position: 'right',
                  formatter: (props: any) => {
                    const { value } = props;
                    return value ? value.toLocaleString() : '';
                  },
                  fill: theme.palette.text.primary,
                  fontSize: 12,
                } : false}
              >
                {rechartsData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Bar>
            </>
          )}
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default BarChartWidget;
