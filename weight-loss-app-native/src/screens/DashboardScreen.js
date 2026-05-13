import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import useStore from '../../store';

const { width: screenWidth } = Dimensions.get('window');

export default function DashboardScreen({ onNavigate }) {
  const { records, dietRecords, exerciseRecords, profile } = useStore();

  const sortedRecords = [...records].sort((a, b) => new Date(b.date) - new Date(a.date));
  const latestWeight = sortedRecords.length > 0 ? sortedRecords[0].weight : null;
  const goalWeight = sortedRecords.length > 0 && sortedRecords[0].goal ? sortedRecords[0].goal : null;

  const today = new Date().toISOString().split('T')[0];
  const todayDiets = dietRecords.filter((r) => r.date.startsWith(today));
  const todayExercise = exerciseRecords.filter((r) => r.date.startsWith(today));

  const totalCalIn = todayDiets.reduce((sum, d) => {
    return sum + d.foods.reduce((s, f) => s + f.calories, 0);
  }, 0);
  const totalCalOut = todayExercise.reduce((sum, e) => sum + e.caloriesBurned, 0);
  const budget = profile.calorieBudget || 2000;
  const remaining = budget - totalCalIn + totalCalOut;

  const chartData = {
    labels: [...records]
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .map((r) => `${new Date(r.date).getMonth() + 1}/${new Date(r.date).getDate()}`),
    datasets: [{
      data: [...records]
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .map((r) => r.weight),
      color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
      strokeWidth: 3,
    }],
  };

  const getWeightDiff = () => {
    if (records.length < 2) return null;
    const first = [...records].sort((a, b) => new Date(a.date) - new Date(b.date))[0].weight;
    return (first - latestWeight).toFixed(1);
  };
  const weightDiff = getWeightDiff();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Calorie Ring */}
      <View style={styles.calorieSection}>
        <View style={styles.calorieRing}>
          <View style={[styles.ringBg, { borderColor: remaining >= 0 ? '#10b981' : '#ef4444' }]}>
            <Text style={styles.ringMain}>{remaining >= 0 ? remaining : 0} kcal</Text>
            <Text style={styles.ringSub}>今日剩余</Text>
          </View>
        </View>
        <View style={styles.calorieDetails}>
          <View style={styles.calItem}>
            <Text style={[styles.calValue, { color: '#f59e0b' }]}>{totalCalIn}</Text>
            <Text style={styles.calLabel}>已摄入</Text>
          </View>
          <View style={styles.calDivider} />
          <View style={styles.calItem}>
            <Text style={[styles.calValue, { color: '#10b981' }]}>{totalCalOut}</Text>
            <Text style={styles.calLabel}>已消耗</Text>
          </View>
          <View style={styles.calDivider} />
          <View style={styles.calItem}>
            <Text style={[styles.calValue, { color: '#3b82f6' }]}>{budget}</Text>
            <Text style={styles.calLabel}>预算</Text>
          </View>
        </View>
      </View>

      {/* Weight Stats */}
      <View style={styles.statsRow}>
        <StatCard
          title="当前体重"
          value={latestWeight ? `${latestWeight} kg` : '--'}
          color="#3b82f6"
        />
        <StatCard
          title={goalWeight ? `目标 ${goalWeight}kg` : '目标体重'}
          value={goalWeight && latestWeight
            ? `${Math.abs((latestWeight - goalWeight)).toFixed(1)} kg`
            : '--'}
          color="#10b981"
        />
        <StatCard
          title="累计变化"
          value={weightDiff !== null
            ? (weightDiff > 0 ? `-${weightDiff}` : weightDiff < 0 ? `+${Math.abs(weightDiff)}` : '0') + ' kg'
            : '--'}
          color={weightDiff > 0 ? '#10b981' : '#ef4444'}
        />
      </View>

      {/* Weight Chart */}
      <View style={styles.chartCard}>
        <Text style={styles.sectionTitle}>体重趋势</Text>
        {records.length > 1 ? (
          <LineChart
            data={chartData}
            width={screenWidth - 80}
            height={200}
            chartConfig={{
              backgroundColor: '#ffffff',
              backgroundGradientFrom: '#ffffff',
              backgroundGradientTo: '#ffffff',
              decimalPlaces: 1,
              color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(100, 116, 139, ${opacity})`,
              style: { borderRadius: 16 },
              propsForDots: { r: '4', strokeWidth: '2', stroke: '#10b981' },
            }}
            bezier
            style={styles.chart}
          />
        ) : (
          <View style={styles.emptyChart}>
            <Text style={styles.emptyText}>添加体重记录后显示趋势</Text>
          </View>
        )}
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>快捷记录</Text>
        <View style={styles.actionRow}>
          <QuickAction
            icon="🍽️"
            label="加饮食"
            color="#f59e0b"
            onPress={() => onNavigate('diet')}
          />
          <QuickAction
            icon="🏃"
            label="加运动"
            color="#3b82f6"
            onPress={() => onNavigate('exercise')}
          />
          <QuickAction
            icon="⚖️"
            label="记体重"
            color="#10b981"
            onPress={() => onNavigate('add')}
          />
          <QuickAction
            icon="📊"
            label="营养"
            color="#8b5cf6"
            onPress={() => onNavigate('nutrition')}
          />
        </View>
      </View>
    </ScrollView>
  );
}

function StatCard({ title, value, color }) {
  return (
    <View style={cardStyles.card}>
      <Text style={cardStyles.title}>{title}</Text>
      <Text style={[cardStyles.value, { color }]}>{value}</Text>
    </View>
  );
}

function QuickAction({ icon, label, color, onPress }) {
  return (
    <View style={qaStyles.container}>
      <View style={[qaStyles.btn, { backgroundColor: `${color}15` }]}>
        <Text style={qaStyles.icon}>{icon}</Text>
      </View>
      <Text style={qaStyles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingBottom: 100 },
  calorieSection: {
    backgroundColor: '#ffffff', borderRadius: 20, padding: 24,
    alignItems: 'center', marginBottom: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  calorieRing: { marginBottom: 20 },
  ringBg: {
    width: 120, height: 120, borderRadius: 60,
    borderWidth: 8, justifyContent: 'center', alignItems: 'center',
  },
  ringMain: { fontSize: 28, fontWeight: '700', color: '#0f172a' },
  ringSub: { fontSize: 12, color: '#94a3b8', marginTop: 2 },
  calorieDetails: { flexDirection: 'row', alignItems: 'center' },
  calItem: { flex: 1, alignItems: 'center' },
  calValue: { fontSize: 18, fontWeight: '700' },
  calLabel: { fontSize: 11, color: '#94a3b8', marginTop: 2 },
  calDivider: { width: 1, height: 32, backgroundColor: '#e2e8f0' },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  chartCard: {
    backgroundColor: '#ffffff', borderRadius: 20, padding: 20, marginBottom: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  sectionTitle: { fontSize: 15, fontWeight: '600', color: '#475569', marginBottom: 12 },
  chart: { borderRadius: 16, marginLeft: -8 },
  emptyChart: { height: 200, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: '#94a3b8', fontSize: 14 },
  quickActions: { marginBottom: 16 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-around', gap: 12 },
});

const cardStyles = StyleSheet.create({
  card: {
    flex: 1, backgroundColor: '#ffffff', borderRadius: 16, padding: 16,
    alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  title: { fontSize: 11, color: '#64748b', marginBottom: 6 },
  value: { fontSize: 20, fontWeight: '700' },
});

const qaStyles = StyleSheet.create({
  container: { alignItems: 'center', gap: 6 },
  btn: { width: 56, height: 56, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  icon: { fontSize: 26 },
  label: { fontSize: 12, color: '#64748b', fontWeight: '500' },
});
