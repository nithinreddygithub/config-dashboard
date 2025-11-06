import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  useTheme,
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import { WidgetProps } from '../../types/dashboard';
import { formatValue } from '../../utils/chartUtils';

const CardWidget: React.FC<WidgetProps> = ({ title, data }) => {
  const theme = useTheme();

  if (!data) {
    return (
      <Card>
        <CardContent>
          <Typography color="text.secondary">No data available</Typography>
        </CardContent>
      </Card>
    );
  }

  const { value, currency, change, trend } = data;
  const isPositive = trend === 'up' || change >= 0;
  const TrendIcon = isPositive ? TrendingUpIcon : TrendingDownIcon;
  const changeColor = isPositive ? theme.palette.success.main : theme.palette.error.main;

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" color="text.secondary">
          {title}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mb: 1 }}>
          <Typography variant="h4" component="div" fontWeight="bold">
            {formatValue(value, { currency })}
          </Typography>
        </Box>
        {change !== undefined && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              color: changeColor,
            }}
          >
            <TrendIcon fontSize="small" />
            <Typography variant="body2" fontWeight="medium">
              {Math.abs(change)}% {isPositive ? 'increase' : 'decrease'}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default CardWidget;


