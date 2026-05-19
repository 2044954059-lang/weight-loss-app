import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Modal,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import useStore from './store';
import DashboardScreen from './src/screens/DashboardScreen';
import DietScreen from './src/screens/DietScreen';
import ExerciseScreen from './src/screens/ExerciseScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import NutritionScreen from './src/screens/NutritionScreen';

const TABS = [
  { key: 'home', label: '主页', icon: '📊' },
  { key: 'diet', label: '饮食', icon: '🍽️' },
  { key: 'exercise', label: '运动', icon: '🏃' },
  { key: 'profile', label: '我的', icon: '👤' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [showWeightModal, setShowWeightModal] = useState(false);
  const [subScreen, setSubScreen] = useState(null); // 'nutrition'
  const { records, addRecord, deleteRecord, clearRecords } = useStore();

  const [currentWeight, setCurrentWeight] = useState('');
  const [goalWeight, setGoalWeight] = useState('');
  const [notes, setNotes] = useState('');

  const sortedRecords = [...records].sort((a, b) => new Date(b.date) - new Date(a.date));

  const handleSubmit = () => {
    if (!currentWeight) {
      Alert.alert('提示', '请输入当前体重');
      return;
    }
    addRecord({
      weight: parseFloat(currentWeight),
      notes,
      goal: goalWeight ? parseFloat(goalWeight) : undefined,
    });
    setCurrentWeight('');
    setNotes('');
    setGoalWeight('');
    setShowWeightModal(false);
  };

  const handleClearRecords = () => {
    Alert.alert(
      '确认',
      '确定要清空所有体重记录吗？',
      [
        { text: '取消', style: 'cancel' },
        { text: '确定', onPress: clearRecords },
      ]
    );
  };

  const handleNavigate = (target) => {
    if (target === 'add') {
      setShowWeightModal(true);
    } else if (target === 'nutrition') {
      setSubScreen('nutrition');
    } else {
      setActiveTab(target);
    }
  };

  const renderContent = () => {
    if (subScreen === 'nutrition') {
      return <NutritionScreen />;
    }

    switch (activeTab) {
      case 'home':
        return <DashboardScreen onNavigate={handleNavigate} />;
      case 'diet':
        return <DietScreen />;
      case 'exercise':
        return <ExerciseScreen />;
      case 'profile':
        return (
          <View style={{ flex: 1 }}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <ProfileScreen />
              {/* Weight history in profile tab */}
              <View style={styles.weightSection}>
                <View style={styles.weightSectionHeader}>
                  <Text style={styles.weightSectionTitle}>体重记录</Text>
                  <View style={styles.weightHeaderActions}>
                    <TouchableOpacity onPress={() => setShowWeightModal(true)} style={styles.addWeightBtn}>
                      <Text style={styles.addWeightText}>+ 记体重</Text>
                    </TouchableOpacity>
                    {records.length > 0 && (
                      <TouchableOpacity onPress={handleClearRecords} style={styles.clearBtn}>
                        <Text style={styles.clearBtnText}>清空</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
                {sortedRecords.length === 0 ? (
                  <View style={styles.emptyWeight}>
                    <Text style={styles.emptyWeightText}>暂无体重记录</Text>
                  </View>
                ) : (
                  sortedRecords.map((record) => (
                    <View key={record.id} style={styles.weightCard}>
                      <View style={styles.weightCardLeft}>
                        <Text style={styles.weightValue}>{record.weight} kg</Text>
                        {record.goal && (
                          <View style={styles.goalBadge}>
                            <Text style={styles.goalBadgeText}>目标 {record.goal}kg</Text>
                          </View>
                        )}
                      </View>
                      <View style={styles.weightCardRight}>
                        <Text style={styles.weightDate}>
                          {new Date(record.date).toLocaleString('zh-CN')}
                        </Text>
                        {record.notes ? (
                          <Text style={styles.weightNotes}>{record.notes}</Text>
                        ) : null}
                      </View>
                      <TouchableOpacity onPress={() => deleteRecord(record.id)} style={styles.weightDelete}>
                        <Text style={styles.weightDeleteText}>🗑️</Text>
                      </TouchableOpacity>
                    </View>
                  ))
                )}
              </View>
            </ScrollView>
          </View>
        );
      default:
        return null;
    }
  };

  const getTitle = () => {
    if (subScreen === 'nutrition') return '营养分析';
    const tab = TABS.find((t) => t.key === activeTab);
    return tab ? tab.label : '减肥记录';
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          {subScreen ? (
            <TouchableOpacity onPress={() => setSubScreen(null)} style={styles.backBtn}>
              <Text style={styles.backBtnText}>←</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.headerIcon}>
              <Text style={styles.headerIconText}>⚖️</Text>
            </View>
          )}
          <Text style={styles.headerTitle}>{getTitle()}</Text>
        </View>
        <TouchableOpacity onPress={() => setShowWeightModal(true)} style={styles.quickWeightBtn}>
          <Text style={styles.quickWeightText}>+</Text>
        </TouchableOpacity>
      </View>

      {renderContent()}

      {/* Weight recording modal */}
      <Modal visible={showWeightModal} animationType="slide">
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowWeightModal(false)}>
              <Text style={styles.modalCancel}>取消</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>记录体重</Text>
            <View style={{ width: 40 }} />
          </View>
          <ScrollView style={styles.modalContent}>
            <View style={styles.modalCard}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>当前体重 (kg)</Text>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  value={currentWeight}
                  onChangeText={setCurrentWeight}
                  placeholder="例如: 75.5"
                  placeholderTextColor="#94a3b8"
                />
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  目标体重 (kg) <Text style={styles.optionalText}>(可选)</Text>
                </Text>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  value={goalWeight}
                  onChangeText={setGoalWeight}
                  placeholder="例如: 70.0"
                  placeholderTextColor="#94a3b8"
                />
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  备注 <Text style={styles.optionalText}>(可选)</Text>
                </Text>
                <TextInput
                  style={[styles.input, styles.textarea]}
                  value={notes}
                  onChangeText={setNotes}
                  placeholder="今天感觉如何？"
                  placeholderTextColor="#94a3b8"
                  multiline
                  numberOfLines={3}
                />
              </View>
              <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
                <Text style={styles.submitBtnText}>保存记录</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Bottom tab bar */}
      {!subScreen && (
        <View style={styles.bottomNav}>
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={[styles.navItem, activeTab === tab.key && styles.navItemActive]}
              onPress={() => setActiveTab(tab.key)}
            >
              <Text style={[styles.navIcon, activeTab === tab.key && styles.navIconActive]}>
                {tab.icon}
              </Text>
              <Text style={[styles.navLabel, activeTab === tab.key && styles.navLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14,
    backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#e2e8f0',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerIcon: {
    width: 38, height: 38, borderRadius: 19, backgroundColor: '#d1fae5',
    justifyContent: 'center', alignItems: 'center',
  },
  headerIconText: { fontSize: 18 },
  headerTitle: { fontSize: 19, fontWeight: '700', color: '#0f172a' },
  backBtn: { padding: 4 },
  backBtnText: { fontSize: 20, color: '#64748b' },
  quickWeightBtn: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: '#10b981',
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#10b981', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 4, elevation: 4,
  },
  quickWeightText: { color: '#ffffff', fontSize: 20, fontWeight: '300' },

  // Weight modal
  modalContainer: { flex: 1, backgroundColor: '#f8fafc' },
  modalHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#e2e8f0',
  },
  modalCancel: { fontSize: 15, color: '#64748b' },
  modalTitle: { fontSize: 16, fontWeight: '600', color: '#0f172a' },
  modalContent: { flex: 1, padding: 16 },
  modalCard: {
    backgroundColor: '#ffffff', borderRadius: 20, padding: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  inputGroup: { marginBottom: 20 },
  inputLabel: { fontSize: 14, fontWeight: '500', color: '#475569', marginBottom: 8 },
  optionalText: { fontWeight: '400', color: '#94a3b8' },
  input: {
    backgroundColor: '#f8fafc', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#0f172a',
  },
  textarea: { height: 96, textAlignVertical: 'top' },
  submitBtn: {
    backgroundColor: '#10b981', borderRadius: 14, paddingVertical: 16, alignItems: 'center',
    shadowColor: '#10b981', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4,
  },
  submitBtnText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },

  // Weight history in profile
  weightSection: { padding: 16 },
  weightSectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12,
  },
  weightSectionTitle: { fontSize: 16, fontWeight: '600', color: '#0f172a' },
  weightHeaderActions: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  addWeightBtn: { paddingHorizontal: 12, paddingVertical: 6, backgroundColor: '#d1fae5', borderRadius: 8 },
  addWeightText: { fontSize: 13, color: '#059669', fontWeight: '500' },
  clearBtn: { paddingHorizontal: 12, paddingVertical: 6 },
  clearBtnText: { fontSize: 13, color: '#ef4444' },
  emptyWeight: {
    backgroundColor: '#ffffff', borderRadius: 16, padding: 32, alignItems: 'center',
    borderWidth: 1, borderStyle: 'dashed', borderColor: '#e2e8f0',
  },
  emptyWeightText: { color: '#94a3b8', fontSize: 14 },
  weightCard: {
    backgroundColor: '#ffffff', borderRadius: 14, padding: 16, marginBottom: 8,
    flexDirection: 'row', alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1,
  },
  weightCardLeft: { flexDirection: 'row', alignItems: 'center', gap: 8, width: 120 },
  weightValue: { fontSize: 20, fontWeight: '700', color: '#0f172a' },
  goalBadge: { backgroundColor: '#d1fae5', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12 },
  goalBadgeText: { fontSize: 10, color: '#059669', fontWeight: '500' },
  weightCardRight: { flex: 1 },
  weightDate: { fontSize: 12, color: '#94a3b8' },
  weightNotes: { fontSize: 13, color: '#64748b', marginTop: 2 },
  weightDelete: { padding: 4 },
  weightDeleteText: { fontSize: 18 },

  // Bottom nav
  bottomNav: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: '#ffffff', borderTopWidth: 1, borderTopColor: '#e2e8f0',
    flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 10, paddingBottom: 22,
  },
  navItem: { alignItems: 'center', paddingVertical: 6, paddingHorizontal: 20, borderRadius: 12 },
  navItemActive: { backgroundColor: '#d1fae5' },
  navIcon: { fontSize: 24, marginBottom: 2, opacity: 0.4 },
  navIconActive: { opacity: 1 },
  navLabel: { fontSize: 11, color: '#94a3b8', fontWeight: '500' },
  navLabelActive: { color: '#059669' },
});
