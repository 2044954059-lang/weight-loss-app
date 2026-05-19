import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import useStore from '../../store';
import { EXERCISE_TYPES } from '../data/exercises';
import { calculateExerciseCalories } from '../utils/calculations';

export default function ExerciseScreen() {
  const { exerciseRecords, addExerciseRecord, deleteExerciseRecord, profile } = useStore();
  const [selectedType, setSelectedType] = useState(null);
  const [duration, setDuration] = useState('');

  const handleAdd = () => {
    if (!selectedType) {
      Alert.alert('提示', '请选择运动类型');
      return;
    }
    if (!duration || parseFloat(duration) <= 0) {
      Alert.alert('提示', '请输入有效时长');
      return;
    }
    const exercise = EXERCISE_TYPES.find((e) => e.key === selectedType);
    const calories = calculateExerciseCalories(
      exercise.met, profile.weight, parseFloat(duration)
    );
    addExerciseRecord({
      type: selectedType,
      typeName: exercise.name,
      icon: exercise.icon,
      duration: parseFloat(duration),
      caloriesBurned: calories,
    });
    setDuration('');
    setSelectedType(null);
  };

  const today = new Date().toISOString().split('T')[0];
  const todayRecords = exerciseRecords.filter((r) => r.date.startsWith(today));
  const todayCal = todayRecords.reduce((s, r) => s + r.caloriesBurned, 0);

  const sortedRecords = [...exerciseRecords]
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Today Summary */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>今日运动</Text>
        <Text style={styles.summaryCal}>{todayCal} kcal</Text>
        <Text style={styles.summarySub}>已消耗</Text>
      </View>

      {/* Quick Add */}
      <View style={styles.addCard}>
        <Text style={styles.sectionTitle}>记录运动</Text>

        <Text style={styles.label}>选择类型</Text>
        <View style={styles.typeGrid}>
          {EXERCISE_TYPES.map((ex) => (
            <TouchableOpacity
              key={ex.key}
              style={[styles.typeItem, selectedType === ex.key && styles.typeItemActive]}
              onPress={() => setSelectedType(ex.key)}
            >
              <Text style={styles.typeIcon}>{ex.icon}</Text>
              <Text style={[styles.typeName, selectedType === ex.key && styles.typeNameActive]}>
                {ex.name}
              </Text>
              <Text style={styles.typeMet}>MET {ex.met}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={duration}
            onChangeText={setDuration}
            placeholder="时长(分钟)"
            keyboardType="numeric"
            placeholderTextColor="#94a3b8"
          />
          <TouchableOpacity style={styles.submitBtn} onPress={handleAdd}>
            <Text style={styles.submitText}>记录</Text>
          </TouchableOpacity>
        </View>

        {selectedType && duration && (
          <Text style={styles.preview}>
            预计消耗：{calculateExerciseCalories(
              EXERCISE_TYPES.find((e) => e.key === selectedType).met,
              profile.weight,
              parseFloat(duration) || 0
            )} kcal
          </Text>
        )}
      </View>

      {/* History */}
      <View style={styles.historySection}>
        <Text style={styles.sectionTitle}>运动记录</Text>
        {sortedRecords.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>还没有运动记录</Text>
          </View>
        ) : (
          sortedRecords.map((record) => (
            <View key={record.id} style={styles.recordCard}>
              <View style={styles.recordLeft}>
                <Text style={styles.recordIcon}>{record.icon}</Text>
                <View style={styles.recordInfo}>
                  <Text style={styles.recordTitle}>{record.typeName}</Text>
                  <Text style={styles.recordMeta}>
                    {record.duration}分钟 · {new Date(record.date).toLocaleString('zh-CN')}
                  </Text>
                </View>
              </View>
              <View style={styles.recordRight}>
                <Text style={styles.recordCal}>{record.caloriesBurned} kcal</Text>
                <TouchableOpacity onPress={() => deleteExerciseRecord(record.id)}>
                  <Text style={styles.deleteBtn}>🗑️</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  summaryCard: {
    backgroundColor: '#3b82f6', margin: 16, borderRadius: 20, padding: 24,
    alignItems: 'center', shadowColor: '#3b82f6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4,
  },
  summaryTitle: { fontSize: 14, color: '#bfdbfe' },
  summaryCal: { fontSize: 40, fontWeight: '700', color: '#ffffff', marginVertical: 4 },
  summarySub: { fontSize: 13, color: '#bfdbfe' },
  addCard: {
    backgroundColor: '#ffffff', marginHorizontal: 16, borderRadius: 20, padding: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  sectionTitle: { fontSize: 15, fontWeight: '600', color: '#475569', marginBottom: 12 },
  label: { fontSize: 13, color: '#64748b', marginBottom: 8 },
  typeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  typeItem: {
    width: '30%', padding: 10, borderRadius: 12, backgroundColor: '#f8fafc',
    alignItems: 'center', borderWidth: 1, borderColor: '#e2e8f0',
  },
  typeItemActive: { backgroundColor: '#eff6ff', borderColor: '#3b82f6' },
  typeIcon: { fontSize: 24, marginBottom: 4 },
  typeName: { fontSize: 12, color: '#64748b', fontWeight: '500' },
  typeNameActive: { color: '#2563eb' },
  typeMet: { fontSize: 10, color: '#94a3b8' },
  inputRow: { flexDirection: 'row', gap: 10 },
  input: {
    flex: 1, padding: 12, backgroundColor: '#f8fafc', borderRadius: 12,
    borderWidth: 1, borderColor: '#e2e8f0', fontSize: 14, color: '#0f172a',
  },
  submitBtn: {
    backgroundColor: '#3b82f6', paddingHorizontal: 24, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center',
  },
  submitText: { color: '#ffffff', fontSize: 15, fontWeight: '600' },
  preview: { textAlign: 'center', color: '#3b82f6', fontSize: 13, marginTop: 10 },
  historySection: { padding: 16, paddingBottom: 100 },
  empty: {
    backgroundColor: '#ffffff', borderRadius: 16, padding: 48, alignItems: 'center',
    borderWidth: 1, borderStyle: 'dashed', borderColor: '#e2e8f0',
  },
  emptyText: { color: '#94a3b8', fontSize: 14 },
  recordCard: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#ffffff', borderRadius: 14, padding: 16, marginBottom: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1,
  },
  recordLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  recordIcon: { fontSize: 28 },
  recordInfo: { flex: 1 },
  recordTitle: { fontSize: 15, fontWeight: '600', color: '#334155' },
  recordMeta: { fontSize: 12, color: '#94a3b8', marginTop: 2 },
  recordRight: { alignItems: 'flex-end', gap: 4 },
  recordCal: { fontSize: 16, fontWeight: '700', color: '#3b82f6' },
  deleteBtn: { fontSize: 16, padding: 4 },
});
