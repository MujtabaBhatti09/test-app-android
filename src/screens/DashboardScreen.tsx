import React from 'react';
import { 
  View, 
  ScrollView, 
  Text, 
  StyleSheet,
  Dimensions 
} from 'react-native';
import { theme } from '../theme/theme';
import { useApp } from '../context/AppContext';
import { SectionTitle } from '../components/SectionTitle';
import { formatCurrency } from '../utils/helpers';
import { useOfflineSync } from '../hooks/useOfflineSync';

const { width } = Dimensions.get('window');

export const DashboardScreen: React.FC = () => {
  const { foods, sales, expenses } = useApp();
  const { isOnline, queueSize } = useOfflineSync();

  const totalSales = sales.reduce((sum, sale) => sum + sale.amount, 0);
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const netProfit = totalSales - totalExpenses;
  const lowStockItems = foods.filter(food => food.stock < 10).length;

  const recentSales = sales.slice(-5).reverse();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView>
        {/* Status Bar */}
        <View style={[styles.statusBar, { 
          backgroundColor: isOnline ? theme.colors.success : theme.colors.warning 
        }]}>
          <Text style={styles.statusText}>
            {isOnline ? '● Online' : '● Offline'}
            {queueSize > 0 && ` • ${queueSize} items in sync queue`}
          </Text>
        </View>

        {/* Metrics Cards */}
        <View style={styles.metricsContainer}>
          <MetricCard
            title="Total Sales"
            value={formatCurrency(totalSales)}
            color={theme.colors.success}
          />
          <MetricCard
            title="Total Expenses"
            value={formatCurrency(totalExpenses)}
            color={theme.colors.error}
          />
          <MetricCard
            title="Net Profit"
            value={formatCurrency(netProfit)}
            color={netProfit >= 0 ? theme.colors.success : theme.colors.error}
          />
          <MetricCard
            title="Low Stock Items"
            value={lowStockItems.toString()}
            color={theme.colors.warning}
          />
        </View>

        {/* Recent Sales */}
        <SectionTitle>Recent Sales</SectionTitle>
        <View style={styles.section}>
          {recentSales.map(sale => (
            <View 
              key={sale.id} 
              style={[styles.saleRow, { 
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border 
              }]}
            >
              <View>
                <Text style={[styles.saleDate, { color: theme.colors.text }]}>
                  {sale.date}
                </Text>
                <Text style={[styles.saleItems, { color: theme.colors.textSecondary }]}>
                  {sale.items} items
                </Text>
              </View>
              <Text style={[styles.saleAmount, { color: theme.colors.success }]}>
                {formatCurrency(sale.amount)}
              </Text>
            </View>
          ))}
        </View>

        {/* Quick Stats */}
        <SectionTitle>Inventory Overview</SectionTitle>
        <View style={[styles.statsCard, { 
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border 
        }]}>
          <StatRow 
            label="Total Products" 
            value={foods.length.toString()} 
          />
          <StatRow 
            label="Total Stock Value" 
            value={formatCurrency(foods.reduce((sum, f) => sum + (f.price * f.stock), 0))} 
          />
          <StatRow 
            label="Categories" 
            value={new Set(foods.map(f => f.category)).size.toString()} 
          />
        </View>
      </ScrollView>
    </View>
  );
};

const MetricCard: React.FC<{ title: string; value: string; color: string }> = ({ 
  title, 
  value, 
  color 
}) => (
  <View style={[styles.metricCard, { 
    backgroundColor: theme.colors.card,
    borderColor: theme.colors.border 
  }]}>
    <Text style={[styles.metricTitle, { color: theme.colors.textSecondary }]}>
      {title}
    </Text>
    <Text style={[styles.metricValue, { color }]}>
      {value}
    </Text>
  </View>
);

const StatRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.statRow}>
    <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
      {label}
    </Text>
    <Text style={[styles.statValue, { color: theme.colors.text }]}>
      {value}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  statusBar: {
    padding: 8,
    alignItems: 'center'
  },
  statusText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600'
  },
  metricsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 12
  },
  metricCard: {
    width: (width - 44) / 2,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1
  },
  metricTitle: {
    fontSize: 14,
    marginBottom: 8
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold'
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 20
  },
  saleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1
  },
  saleDate: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4
  },
  saleItems: {
    fontSize: 14
  },
  saleAmount: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  statsCard: {
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border
  },
  statLabel: {
    fontSize: 16
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600'
  }
});