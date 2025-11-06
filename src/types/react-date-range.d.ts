declare module 'react-date-range' {
  import { Component } from 'react';

  export interface Range {
    startDate: Date;
    endDate: Date;
    key: string;
  }

  export interface DateRangePickerProps {
    ranges: Range[];
    onChange: (ranges: { selection: Range }) => void;
    months?: number;
    direction?: 'horizontal' | 'vertical';
    showDateDisplay?: boolean;
    rangeColors?: string[];
  }

  export class DateRangePicker extends Component<DateRangePickerProps> {}
}

