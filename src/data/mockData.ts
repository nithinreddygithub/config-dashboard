export const revenueData = {
  value: 125000,
  currency: 'INR',
  change: 12.5,
  trend: 'up'
};

export const ordersData = {
  value: 3420,
  change: 8.3,
  trend: 'up'
};

export const usersData = {
  value: 15230,
  change: -2.1,
  trend: 'down'
};

export const productsData = [
  { id: 1, name: 'Laptop Pro', category: 'Electronics', price: 1299, sales: 450, revenue: 584550 },
  { id: 2, name: 'Wireless Mouse', category: 'Accessories', price: 29, sales: 1200, revenue: 34800 },
  { id: 3, name: 'Mechanical Keyboard', category: 'Accessories', price: 149, sales: 680, revenue: 101320 },
  { id: 4, name: 'Monitor 27"', category: 'Electronics', price: 399, sales: 320, revenue: 127680 },
  { id: 5, name: 'USB-C Hub', category: 'Accessories', price: 49, sales: 890, revenue: 43610 },
  { id: 6, name: 'Webcam HD', category: 'Electronics', price: 79, sales: 560, revenue: 44240 },
  { id: 7, name: 'Desk Lamp', category: 'Furniture', price: 59, sales: 420, revenue: 24780 },
  { id: 8, name: 'Standing Desk', category: 'Furniture', price: 599, sales: 150, revenue: 89850 },
  { id: 9, name: 'Ergonomic Chair', category: 'Furniture', price: 299, sales: 280, revenue: 83720 },
  { id: 10, name: 'Noise Cancelling Headphones', category: 'Electronics', price: 249, sales: 390, revenue: 97110 },
  { id: 11, name: 'Tablet Stand', category: 'Accessories', price: 35, sales: 720, revenue: 25200 },
  { id: 12, name: 'Cable Organizer', category: 'Accessories', price: 15, sales: 1100, revenue: 16500 },
];

// Generate sales data with dates for the last 90 days
// Creates realistic daily sales data with some variation
const generateSalesDataWithDates = () => {
  const data = [];
  const today = new Date();
  
  for (let i = 89; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dayOfMonth = date.getDate();
    const month = date.toLocaleString('default', { month: 'short' });
    
    // Base sales with some variation based on day of month
    const baseSales = 1000 + (dayOfMonth % 7) * 200;
    const randomVariation = Math.floor(Math.random() * 500);
    
    data.push({
      date: date.toISOString().split('T')[0],
      month,
      sales: baseSales + randomVariation,
    });
  }
  
  return data;
};

export const salesTrendData = generateSalesDataWithDates();

// Category distribution data for pie chart
export const categoryDistributionData = [
  { label: 'Electronics', value: 584550 + 127680 + 44240 + 97110 },
  { label: 'Accessories', value: 34800 + 101320 + 43610 + 25200 + 16500 },
  { label: 'Furniture', value: 24780 + 89850 + 83720 },
];

// Top 5 products by revenue for bar chart
export const topProductsRevenueData = [
  { name: 'Laptop Pro', revenue: 584550 },
  { name: 'Noise Cancelling Headphones', revenue: 97110 },
  { name: 'Ergonomic Chair', revenue: 83720 },
  { name: 'Monitor 27"', revenue: 127680 },
  { name: 'Standing Desk', revenue: 89850 },
];

// Monthly revenue trend for line chart
export const monthlyRevenueData = [
  { month: 'Jan', revenue: 125000 },
  { month: 'Feb', revenue: 145000 },
  { month: 'Mar', revenue: 168000 },
  { month: 'Apr', revenue: 189000 },
  { month: 'May', revenue: 210000 },
  { month: 'Jun', revenue: 235000 },
  { month: 'Jul', revenue: 258000 },
  { month: 'Aug', revenue: 275000 },
  { month: 'Sep', revenue: 290000 },
  { month: 'Oct', revenue: 312000 },
  { month: 'Nov', revenue: 335000 },
  { month: 'Dec', revenue: 358000 },
];

// Region sales data for horizontal bar chart
export const regionSalesData = [
  { label: 'North America', value: 1250000 },
  { label: 'Europe', value: 980000 },
  { label: 'Asia Pacific', value: 750000 },
  { label: 'Latin America', value: 420000 },
  { label: 'Middle East', value: 280000 },
];


// Data source registry
export const dataSourceRegistry: Record<string, any> = {
  revenueData,
  ordersData,
  usersData,
  productsData,
  salesTrendData,
  categoryDistributionData,
  topProductsRevenueData,
  monthlyRevenueData,
  regionSalesData,
};


