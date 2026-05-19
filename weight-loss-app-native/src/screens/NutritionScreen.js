import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import useStore from '../../store';

export default function NutritionScreen() {
  const { dietRecords } = useStore();

  const today = new Date().toISOString().split('T')[0];
  const todayDiets = dietRecords.filter((r) => r.date.startsWith(today));

  let totalCal = 0, totalProtein = 0, totalCarbs = 0, totalFat = 0;

  todayDiets.forEach((d) => {
    d.foods.forEach((f) => {
      totalCal += f.calories || 0;
      totalProtein += f.protein || 0;
      totalCarbs += f.carbs || 0;
      totalFat += f.fat || 0;
    });
  });

  const proteinCal = totalProtein * 4;
  const carbsCal = totalCarbs * 4;
  const fatCal = totalFat * 9;
  const macroCal = proteinCal + carbsCal + fatCal;

  const proteinPct = macroCal > 0 ? Math.round((proteinCal / macroCal) * 100) : 0;
  const carbsPct = macroCal > 0 ? Math.round((carbsCal / macroCal) * 100) : 0;
  const fatPct = macroCal > 0 ? Math.round((fatCal / macroCal) * 100) : 0;

  const targetProtein = 30;
  const targetCarbs = 40;
  const targetFat = 30;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Calories from macros */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>今日热量来源</Text>
        <Text style={styles.totalCal}>{totalCal} kcal</Text>
        <Text style={styles.macroCalSub}>
          {macroCal > 0
            ? `蛋白质 ${proteinCal} · 碳水 ${carbsCal} · 脂肪 ${fatCal} kcal`
            : '今天还没记录饮食'}
        </Text>

        {macroCal > 0 && (
          <View style={styles.barContainer}>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { flex: proteinPct || 0.01, backgroundColor: '#3b82f6' }]} />
              <View style={[styles.barFill, { flex: carbsPct || 0.01, backgroundColor: '#f59e0b' }]} />
              <View style={[styles.barFill, { flex: fatPct || 0.01, backgroundColor: '#ef4444' }]} />
            </View>
            <View style={styles.legendRow}>
              <Legend color="#3b82f6" label="蛋白质" pct={proteinPct} />
              <Legend color="#f59e0b" label="碳水" pct={carbsPct} />
              <Legend color="#ef4444" label="脂肪" pct={fatPct} />
            </View>
          </View>
        )}
      </View>

      {/* Macro details */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>营养素详情</Text>

        <MacroRow
          label="蛋白质" value={`${totalProtein}g`} pct={proteinPct}
          target={targetProtein} color="#3b82f6"
          detail="每g提供4kcal热量"
        />
        <MacroRow
          label="碳水化合物" value={`${totalCarbs}g`} pct={carbsPct}
          target={targetCarbs} color="#f59e0b"
          detail="每g提供4kcal热量"
        />
        <MacroRow
          label="脂肪" value={`${totalFat}g`} pct={fatPct}
          target={targetFat} color="#ef4444"
          detail="每g提供9kcal热量"
        />
      </View>

      {/* Food quality guide */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>推荐比例</Text>
        <View style={styles.guideRow}>
          <View style={styles.guideItem}>
            <View style={[styles.guideDot, { backgroundColor: '#3b82f6' }]} />
            <Text style={styles.guideLabel}>蛋白质 30%</Text>
            <Text style={styles.guideDesc}>鸡胸肉、鱼虾、豆制品</Text>
          </View>
          <View style={styles.guideItem}>
            <View style={[styles.guideDot, { backgroundColor: '#f59e0b' }]} />
            <Text style={styles.guideLabel}>碳水 40%</Text>
            <Text style={styles.guideDesc}>粗粮、薯类、水果</Text>
          </View>
          <View style={styles.guideItem}>
            <View style={[styles.guideDot, { backgroundColor: '#ef4444' }]} />
            <Text style={styles.guideLabel}>脂肪 30%</Text>
            <Text style={styles.guideDesc}>坚果、橄榄油、鱼油</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

function MacroRow({ label, value, pct, target, color, detail }) {
  const progress = Math.min(pct / target, 1);
  return (
    <View style={styles.macroRow}>
      <View style={styles.macroHeader}>
        <View style={styles.macroLeft}>
          <View style={[styles.macroDot, { backgroundColor: color }]} />
          <Text style={styles.macroLabel}>{label}</Text>
        </View>
        <Text style={styles.macroValue}>{value}</Text>
      </View>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { flex: progress || 0.02, backgroundColor: color }]} />
        <View style={{ flex: 1 - (progress || 0) }} />
      </View>
      <Text style={styles.macroDetail}>{detail} · 目标 {target}%</Text>
    </View>
  );
}

function Legend({ color, label, pct }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label} {pct}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc', padding: 16, paddingBottom: 100 },
  card: {
    backgroundColor: '#ffffff', borderRadius: 20, padding: 20, marginBottom: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#0f172a', marginBottom: 12 },
  totalCal: { fontSize: 36, fontWeight: '700', color: '#0f172a', textAlign: 'center' },
  macroCalSub: { fontSize: 12, color: '#94a3b8', textAlign: 'center', marginTop: 4 },
  barContainer: { marginTop: 16 },
  barTrack: { height: 12, borderRadius: 6, backgroundColor: '#f1f5f9', flexDirection: 'row', overflow: 'hidden' },
  barFill: { height: '100%' },
  legendRow: { flexDirection: 'row', justifyContent: 'center', gap: 20, marginTop: 10 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { fontSize: 12, color: '#64748b' },
  macroRow: { marginBottom: 16 },
  macroHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  macroLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  macroDot: { width: 10, height: 10, borderRadius: 5 },
  macroLabel: { fontSize: 14, fontWeight: '500', color: '#334155' },
  macroValue: { fontSize: 16, fontWeight: '700', color: '#0f172a' },
  progressTrack: { height: 6, borderRadius: 3, backgroundColor: '#f1f5f9', flexDirection: 'row', overflow: 'hidden', marginBottom: 4 },
  progressFill: { height: '100%' },
  macroDetail: { fontSize: 11, color: '#94a3b8' },
  guideRow: { gap: 12 },
  guideItem: { gap: 2 },
  guideDot: { width: 8, height: 8, borderRadius: 4, marginBottom: 2 },
  guideLabel: { fontSize: 13, fontWeight: '600', color: '#334155' },
  guideDesc: { fontSize: 12, color: '#94a3b8' },
});
