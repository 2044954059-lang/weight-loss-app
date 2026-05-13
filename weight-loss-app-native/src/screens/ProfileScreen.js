import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import useStore from '../../store';
import { calculateBMR, calculateTDEE, calculateBudget } from '../utils/calculations';

const ACTIVITY_LEVELS = [
  { key: 'sedentary', label: '久坐', desc: '几乎不运动' },
  { key: 'light', label: '轻度活动', desc: '每周1-3次运动' },
  { key: 'moderate', label: '中度活动', desc: '每周3-5次运动' },
  { key: 'heavy', label: '重度活动', desc: '每周6-7次运动' },
];

export default function ProfileScreen() {
  const { profile, updateProfile } = useStore();
  const [gender, setGender] = useState(profile.gender);
  const [age, setAge] = useState(String(profile.age));
  const [height, setHeight] = useState(String(profile.height));
  const [weight, setWeight] = useState(String(profile.weight));
  const [activityLevel, setActivityLevel] = useState(profile.activityLevel);

  const bmr = calculateBMR(gender, parseFloat(weight) || 0, parseFloat(height) || 0, parseInt(age) || 0);
  const tdee = calculateTDEE(bmr, activityLevel);
  const budget = calculateBudget(tdee);

  const saveProfile = () => {
    if (!age || !height || !weight) {
      Alert.alert('提示', '请填写完整信息');
      return;
    }
    updateProfile({
      gender,
      age: parseInt(age),
      height: parseFloat(height),
      weight: parseFloat(weight),
      activityLevel,
      calorieBudget: budget,
    });
    Alert.alert('提示', '设置已保存');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Basics */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>基本信息</Text>

        <View style={styles.genderRow}>
          <TouchableOpacity
            style={[styles.genderBtn, gender === 'male' && styles.genderBtnActive]}
            onPress={() => setGender('male')}
          >
            <Text style={[styles.genderIcon, gender === 'male' && styles.genderIconActive]}>👨</Text>
            <Text style={[styles.genderText, gender === 'male' && styles.genderTextActive]}>男性</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.genderBtn, gender === 'female' && styles.genderBtnActive]}
            onPress={() => setGender('female')}
          >
            <Text style={[styles.genderIcon, gender === 'female' && styles.genderIconActive]}>👩</Text>
            <Text style={[styles.genderText, gender === 'female' && styles.genderTextActive]}>女性</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputRow}>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.inputLabel}>年龄</Text>
            <TextInput
              style={styles.input} value={age}
              onChangeText={setAge} keyboardType="numeric"
              placeholder="25" placeholderTextColor="#94a3b8"
            />
          </View>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.inputLabel}>身高 (cm)</Text>
            <TextInput
              style={styles.input} value={height}
              onChangeText={setHeight} keyboardType="numeric"
              placeholder="170" placeholderTextColor="#94a3b8"
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>当前体重 (kg)</Text>
          <TextInput
            style={styles.input} value={weight}
            onChangeText={setWeight} keyboardType="numeric"
            placeholder="75" placeholderTextColor="#94a3b8"
          />
        </View>
      </View>

      {/* Activity Level */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>活动等级</Text>
        {ACTIVITY_LEVELS.map((level) => (
          <TouchableOpacity
            key={level.key}
            style={[styles.levelItem, activityLevel === level.key && styles.levelItemActive]}
            onPress={() => setActivityLevel(level.key)}
          >
            <View style={[styles.radio, activityLevel === level.key && styles.radioActive]}>
              {activityLevel === level.key && <View style={styles.radioInner} />}
            </View>
            <View style={styles.levelInfo}>
              <Text style={styles.levelLabel}>{level.label}</Text>
              <Text style={styles.levelDesc}>{level.desc}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Results */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>热量计算结果</Text>
        <View style={styles.resultRow}>
          <Text style={styles.resultLabel}>基础代谢 (BMR)</Text>
          <Text style={styles.resultValue}>{Math.round(bmr)} kcal</Text>
        </View>
        <View style={styles.resultRow}>
          <Text style={styles.resultLabel}>每日消耗 (TDEE)</Text>
          <Text style={styles.resultValue}>{tdee} kcal</Text>
        </View>
        <View style={[styles.resultRow, styles.resultHighlight]}>
          <Text style={[styles.resultLabel, styles.resultLabelBold]}>推荐日摄入</Text>
          <Text style={styles.resultValueBold}>{budget} kcal</Text>
        </View>
        <Text style={styles.hint}>减重缺口约 500 kcal/天，目标每月减约 2kg</Text>
      </View>

      <TouchableOpacity style={styles.saveBtn} onPress={saveProfile}>
        <Text style={styles.saveBtnText}>保存设置</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc', padding: 16, paddingBottom: 100 },
  card: {
    backgroundColor: '#ffffff', borderRadius: 20, padding: 20, marginBottom: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#0f172a', marginBottom: 16 },
  genderRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  genderBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, padding: 12, borderRadius: 12, backgroundColor: '#f8fafc',
    borderWidth: 1, borderColor: '#e2e8f0',
  },
  genderBtnActive: { backgroundColor: '#eff6ff', borderColor: '#3b82f6' },
  genderIcon: { fontSize: 20, opacity: 0.3 },
  genderIconActive: { opacity: 1 },
  genderText: { fontSize: 14, color: '#94a3b8' },
  genderTextActive: { color: '#2563eb', fontWeight: '600' },
  inputRow: { flexDirection: 'row', gap: 12 },
  inputGroup: { marginBottom: 14 },
  inputLabel: { fontSize: 13, color: '#64748b', marginBottom: 6 },
  input: {
    padding: 12, backgroundColor: '#f8fafc', borderRadius: 10,
    borderWidth: 1, borderColor: '#e2e8f0', fontSize: 15, color: '#0f172a',
  },
  levelItem: {
    flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10,
    paddingHorizontal: 8, borderRadius: 10, marginBottom: 2,
  },
  levelItemActive: { backgroundColor: '#f8fafc' },
  radio: {
    width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#cbd5e1',
    justifyContent: 'center', alignItems: 'center',
  },
  radioActive: { borderColor: '#10b981' },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#10b981' },
  levelInfo: { flex: 1 },
  levelLabel: { fontSize: 14, fontWeight: '500', color: '#334155' },
  levelDesc: { fontSize: 12, color: '#94a3b8' },
  resultRow: {
    flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: '#f1f5f9',
  },
  resultHighlight: {
    backgroundColor: '#ecfdf5', marginHorizontal: -12, paddingHorizontal: 12, borderRadius: 10,
  },
  resultLabel: { fontSize: 14, color: '#64748b' },
  resultLabelBold: { fontWeight: '600', color: '#0f172a' },
  resultValue: { fontSize: 14, fontWeight: '600', color: '#475569' },
  resultValueBold: { fontSize: 20, fontWeight: '700', color: '#10b981' },
  hint: { fontSize: 11, color: '#94a3b8', textAlign: 'center', marginTop: 12 },
  saveBtn: {
    backgroundColor: '#10b981', borderRadius: 14, padding: 16, alignItems: 'center',
    shadowColor: '#10b981', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4,
  },
  saveBtnText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
});
