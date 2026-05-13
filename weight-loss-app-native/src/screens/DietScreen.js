import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import useStore from '../../store';
import { MEAL_TYPES } from '../data/foods';
import AddDietModal from './AddDietScreen';

export default function DietScreen() {
  const { dietRecords, deleteDietRecord } = useStore();
  const [showAdd, setShowAdd] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState('breakfast');

  const today = new Date().toISOString().split('T')[0];
  const todayDiets = dietRecords.filter((r) => r.date.startsWith(today));

  const totalCal = todayDiets.reduce((sum, d) =>
    sum + d.foods.reduce((s, f) => s + f.calories, 0), 0);

  const sortedRecords = [...dietRecords]
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const formatDate = (dateStr) => {
    const parts = dateStr.split('T')[0].split('-');
    return `${parts[1]}/${parts[2]}`;
  };

  return (
    <View style={styles.container}>
      {/* Today summary */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>今日饮食</Text>
        <Text style={styles.summaryCal}>{totalCal} kcal</Text>
        <View style={styles.mealTags}>
          {MEAL_TYPES.map((mt) => {
            const mealDiets = todayDiets.filter((d) => d.mealType === mt.key);
            const mealCal = mealDiets.reduce((sum, d) =>
              sum + d.foods.reduce((s, f) => s + f.calories, 0), 0);
            return (
              <View key={mt.key} style={styles.mealTag}>
                <Text style={styles.mealTagName}>{mt.name}</Text>
                <Text style={styles.mealTagCal}>{mealCal} kcal</Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Meal tabs + add */}
      <View style={styles.mealTabRow}>
        {MEAL_TYPES.map((mt) => (
          <TouchableOpacity
            key={mt.key}
            style={[styles.mealTab, selectedMeal === mt.key && styles.mealTabActive]}
            onPress={() => setSelectedMeal(mt.key)}
          >
            <Text style={[styles.mealTabText, selectedMeal === mt.key && styles.mealTabTextActive]}>
              {mt.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.addButton} onPress={() => setShowAdd(true)}>
        <Text style={styles.addButtonText}>+ 添加食物</Text>
      </TouchableOpacity>

      {/* History */}
      <ScrollView style={styles.historyList} showsVerticalScrollIndicator={false}>
        <Text style={styles.historyTitle}>饮食记录</Text>
        {sortedRecords.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>还没有饮食记录</Text>
          </View>
        ) : (
          sortedRecords.map((record) => (
            <View key={record.id} style={styles.recordCard}>
              <View style={styles.recordHeader}>
                <Text style={styles.recordDate}>
                  {formatDate(record.date)} {MEAL_TYPES.find((m) => m.key === record.mealType)?.name}
                </Text>
                <TouchableOpacity onPress={() => deleteDietRecord(record.id)}>
                  <Text style={styles.deleteBtn}>🗑️</Text>
                </TouchableOpacity>
              </View>
              {record.foods.map((food, idx) => (
                <View key={idx} style={styles.foodRow}>
                  <Text style={styles.foodName}>{food.name}</Text>
                  <Text style={styles.foodWeight}>{food.weight}g</Text>
                  <Text style={styles.foodCal}>{food.calories} kcal</Text>
                </View>
              ))}
              <View style={styles.recordFooter}>
                <Text style={styles.recordTotal}>
                  共 {record.foods.reduce((s, f) => s + f.calories, 0)} kcal
                </Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      <AddDietModal
        visible={showAdd}
        mealType={selectedMeal}
        onClose={() => setShowAdd(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  summaryCard: {
    backgroundColor: '#ffffff', margin: 16, borderRadius: 20, padding: 20,
    alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  summaryTitle: { fontSize: 14, color: '#64748b' },
  summaryCal: { fontSize: 36, fontWeight: '700', color: '#f59e0b', marginVertical: 8 },
  mealTags: { flexDirection: 'row', gap: 8, marginTop: 4 },
  mealTag: { alignItems: 'center', paddingHorizontal: 12 },
  mealTagName: { fontSize: 11, color: '#94a3b8' },
  mealTagCal: { fontSize: 13, fontWeight: '600', color: '#64748b' },
  mealTabRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 8 },
  mealTab: {
    flex: 1, paddingVertical: 10, borderRadius: 12,
    backgroundColor: '#ffffff', alignItems: 'center',
    borderWidth: 1, borderColor: '#e2e8f0',
  },
  mealTabActive: { backgroundColor: '#fef3c7', borderColor: '#f59e0b' },
  mealTabText: { fontSize: 13, color: '#94a3b8', fontWeight: '500' },
  mealTabTextActive: { color: '#d97706' },
  addButton: {
    marginHorizontal: 16, marginTop: 12, padding: 14,
    backgroundColor: '#f59e0b', borderRadius: 12, alignItems: 'center',
    shadowColor: '#f59e0b', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 3,
  },
  addButtonText: { color: '#ffffff', fontSize: 15, fontWeight: '600' },
  historyList: { flex: 1, padding: 16 },
  historyTitle: { fontSize: 15, fontWeight: '600', color: '#475569', marginBottom: 12 },
  empty: {
    backgroundColor: '#ffffff', borderRadius: 16, padding: 48, alignItems: 'center',
    borderWidth: 1, borderStyle: 'dashed', borderColor: '#e2e8f0',
  },
  emptyText: { color: '#94a3b8', fontSize: 14 },
  recordCard: {
    backgroundColor: '#ffffff', borderRadius: 14, padding: 16, marginBottom: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1,
  },
  recordHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  recordDate: { fontSize: 14, fontWeight: '600', color: '#334155' },
  deleteBtn: { fontSize: 18 },
  foodRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4, gap: 8 },
  foodName: { flex: 1, fontSize: 14, color: '#475569' },
  foodWeight: { fontSize: 12, color: '#94a3b8' },
  foodCal: { fontSize: 14, fontWeight: '600', color: '#f59e0b', width: 70, textAlign: 'right' },
  recordFooter: { borderTopWidth: 1, borderTopColor: '#f1f5f9', marginTop: 8, paddingTop: 8 },
  recordTotal: { fontSize: 13, fontWeight: '600', color: '#64748b', textAlign: 'right' },
});
