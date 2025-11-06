export interface WidgetConfig {
  component: 'card' | 'table' | 'chart';
  title: string;
  dataSource: string;
  options?: Record<string, any>;
  gridArea?: string;
  size?: {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
  };
}

export interface DashboardConfig {
  title: string;
  layout?: 'grid' | 'list';
  widgets: WidgetConfig[];
}

export interface WidgetProps {
  title: string;
  data: any;
  options?: Record<string, any>;
}


