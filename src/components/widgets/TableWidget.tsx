import React, { useMemo } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  TablePagination,
  TableSortLabel,
} from '@mui/material';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper,
  SortingState,
} from '@tanstack/react-table';
import { WidgetProps } from '../../types/dashboard';

interface TableData {
  [key: string]: any;
}

interface EnhancedTableWidgetProps {
  title: string;
  data: any;
  columns?: Array<{ key: string; title: string; format?: string }>;
  options?: Record<string, any>;
}

const columnHelper = createColumnHelper<TableData>();

const TableWidget: React.FC<WidgetProps & EnhancedTableWidgetProps> = ({ 
  title, 
  data, 
  columns: configColumns,
  options = {} 
}) => {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  
  const pageSize = options.pageSize || 10;
  const enableSorting = options.sortable !== false && options.enableSorting !== false;
  const enablePagination = options.enablePagination !== false;

  // Convert data array to table format
  const tableData = useMemo(() => {
    if (!data || !Array.isArray(data) || data.length === 0) {
      return [];
    }
    return data;
  }, [data]);

  // Generate columns from config or dynamically from data
  const columns = useMemo(() => {
    if (tableData.length === 0) return [];

    // Use config columns if provided
    if (configColumns && configColumns.length > 0) {
      return configColumns.map((col) => {
        const keyLower = col.key.toLowerCase();
        const isCurrency = col.format === 'currency' || keyLower.includes('price') || keyLower.includes('revenue');
        const isPercent = col.format === 'percent' || keyLower.includes('rate');

        return columnHelper.accessor(col.key, {
          header: col.title,
          cell: (info) => {
            const value = info.getValue();
            // Format based on column format or auto-detect
            if (typeof value === 'number') {
              if (isCurrency) {
                return new Intl.NumberFormat('en-IN', {
                  style: 'currency',
                  currency: 'INR',
                }).format(value);
              }
              if (isPercent) {
                // If value is already a decimal (0.71), multiply by 100, otherwise assume it's already a percentage
                const percentageValue = value < 1 ? value * 100 : value;
                return `${percentageValue.toFixed(2)}%`;
              }
              return value.toLocaleString();
            }
            return value;
          },
        });
      });
    }

    // Auto-generate columns from data - maintain order from data object
    const firstRow = tableData[0];
    return Object.keys(firstRow).map((key) => {
      const keyLower = key.toLowerCase();
      const isCurrency = keyLower.includes('price') || keyLower.includes('revenue');

      return columnHelper.accessor(key, {
        header: () => key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1'),
        cell: (info) => {
          const value = info.getValue();
          // Format numbers and currency
          if (typeof value === 'number') {
            if (isCurrency) {
              return new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
              }).format(value);
            }
            return value.toLocaleString();
          }
          return value;
        },
      });
    });
  }, [tableData, configColumns]);

  const table = useReactTable({
    data: tableData,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize,
      },
    },
    enableSorting,
  });

  if (!data || tableData.length === 0) {
    return (
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {title}
          </Typography>
          <Typography color="text.secondary">No data available</Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 0 }}>
        <Box sx={{ p: 2, pb: 1 }}>
          <Typography variant="h6" gutterBottom>
            {title}
          </Typography>
        </Box>
        <TableContainer component={Paper} sx={{ flexGrow: 1 }}>
          <Table stickyHeader>
            <TableHead>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableCell
                      key={header.id}
                      sx={{
                        backgroundColor: (theme) => theme.palette.mode === 'dark' 
                          ? theme.palette.grey[800] 
                          : theme.palette.grey[100],
                      }}
                    >
                      {enableSorting && header.column.getCanSort() ? (
                        <TableSortLabel
                          active={header.column.getIsSorted() !== false}
                          direction={header.column.getIsSorted() === 'asc' ? 'asc' : 'desc'}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                        </TableSortLabel>
                      ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableHead>
            <TableBody>
              {table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} hover>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        {enablePagination && (
          <TablePagination
            component="div"
            count={tableData.length}
            page={table.getState().pagination.pageIndex}
            onPageChange={(_, page) => table.setPageIndex(page)}
            rowsPerPage={table.getState().pagination.pageSize}
            onRowsPerPageChange={(e) => {
              const size = Number(e.target.value);
              table.setPageSize(size);
            }}
            rowsPerPageOptions={[5, 10, 25, 50]}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default TableWidget;

