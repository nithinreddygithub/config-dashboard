/**
 * Utility functions for chart components
 */

export interface ChartDataPoint {
  label: string;
  value: number;
  [key: string]: any;
}

/**
 * Generate colors for charts based on theme
 */
export function generateChartColors(count: number, theme: any): string[] {
  const colors: string[] = [];
  const palette = [
    theme.palette.primary.main,
    theme.palette.secondary.main,
    theme.palette.success.main,
    theme.palette.error.main,
    theme.palette.warning.main,
    theme.palette.info.main,
  ];

  // Generate colors by cycling through palette
  for (let i = 0; i < count; i++) {
    const baseColor = palette[i % palette.length];
    colors.push(baseColor);
  }

  return colors;
}

/**
 * Normalize data to chart format
 */
export function normalizeChartData(data: any[]): ChartDataPoint[] {
  if (!data || !Array.isArray(data)) {
    return [];
  }

  // Handle different data structures
  if (data.length === 0) {
    return [];
  }

  const firstItem = data[0];

  // If already in {label, value} format
  if (firstItem.label && firstItem.value !== undefined) {
    return data as ChartDataPoint[];
  }

  // If in {month, sales} format
  if (firstItem.month && firstItem.sales !== undefined) {
    return data.map((item: any) => ({
      label: item.month,
      value: item.sales,
    }));
  }

  // If in {name, revenue} or similar format
  if (firstItem.name && firstItem.revenue !== undefined) {
    return data.map((item: any) => ({
      label: item.name,
      value: item.revenue,
    }));
  }

  // If in {name, sales} format
  if (firstItem.name && firstItem.sales !== undefined) {
    return data.map((item: any) => ({
      label: item.name,
      value: item.sales,
    }));
  }

  // Generic fallback - try to extract label and value from first two keys
  const keys = Object.keys(firstItem);
  if (keys.length >= 2) {
    return data.map((item: any) => ({
      label: String(item[keys[0]]),
      value: Number(item[keys[1]]) || 0,
    }));
  }

  return [];
}

/**
 * Calculate total value for pie charts
 */
export function calculateTotal(data: ChartDataPoint[]): number {
  return data.reduce((sum, item) => sum + item.value, 0);
}

/**
 * Format value for display
 */
export function formatValue(value: number, options?: { 
  currency?: string; 
  decimals?: number; 
  percent?: boolean;
  locale?: string;
}): string {
  const selectedLocale = options?.locale || 'en-US';

  // Handle currency formatting
  if (options?.currency) {
    return new Intl.NumberFormat(selectedLocale, {
      style: 'currency',
      currency: options.currency || 'USD',
    }).format(value);
  }

  // Handle percentage formatting
  if (options?.percent) {
    // If value is already a decimal (0.71), multiply by 100, otherwise assume it's already a percentage
    const percentageValue = value < 1 ? value * 100 : value;
    return `${percentageValue.toFixed(2)}%`;
  }
  
  // Default number formatting
  const decimals = options?.decimals ?? 0;
  return value.toLocaleString(selectedLocale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

