import React, { useState, useMemo } from 'react';
import {
  View, Text, StyleSheet, Modal, TextInput,
  TouchableOpacity, ScrollView, SafeAreaView, Alert,
} from 'react-native';
import FOODS from '../data/foods';
import useStore from '../../store';

export default function AddDietModal({ visible, mealType, onClose }) {
  const { addDietRecord } = useStore();
  const [search, setSearch] = useState('');
  const [selectedFood, setSelectedFood] = useState(null);
  const [weight, setWeight] = useState('');
  const [customMode, setCustomMode] = useState(false);
  const [customFood, setCustomFood] = useState({ name: '', cal: '', protein: '', carbs: '', fat: '' });
  const [addedFoods, setAddedFoods] = useState([]);

  const filteredFoods = useMemo(() => {
    if (!search) return FOODS;
    return FOODS.filter((f) => f.name.includes(search));
  }, [search]);

  const addFood = () => {
    if (customMode) {
      if (!customFood.name || !customFood.cal) {
        Alert.alert('提示', '请输入食物名称和热量');
        return;
      }
      const grams = parseFloat(weight) || 100;
      const ratio = grams / 100;
      setAddedFoods((prev) => [...prev, {
        name: customFood.name,
        calories: Math.round(parseFloat(customFood.cal) * ratio),
        weight: grams,
        protein: Math.round((parseFloat(customFood.protein) || 0) * ratio * 10) / 10,
        carbs: Math.round((parseFloat(customFood.carbs) || 0) * ratio * 10) / 10,
        fat: Math.round((parseFloat(customFood.fat) || 0) * ratio * 10) / 10,
      }]);
      setCustomFood({ name: '', cal: '', protein: '', carbs: '', fat: '' });
      setWeight('');
      setCustomMode(false);
      return;
    }

    if (!selectedFood) {
      Alert.alert('提示', '请选择一个食物');
      return;
    }
    const grams = parseFloat(weight) || 100;
    const ratio = grams / 100;
    setAddedFoods((prev) => [...prev, {
      name: selectedFood.name,
      calories: Math.round(selectedFood.cal * ratio),
      weight: grams,
      protein: Math.round(selectedFood.protein * ratio * 10) / 10,
      carbs: Math.round(selectedFood.carbs * ratio * 10) / 10,
      fat: Math.round(selectedFood.fat * ratio * 10) / 10,
    }]);
    setSelectedFood(null);
    setWeight('');
    setSearch('');
  };

  const saveRecord = () => {
    if (addedFoods.length === 0) {
      Alert.alert('提示', '请添加至少一个食物');
      return;
    }
    addDietRecord({ mealType, foods: addedFoods });
    setAddedFoods([]);
    onClose();
  };

  const totalCal = addedFoods.reduce((s, f) => s + f.calories, 0);

  return (
    <Modal visible={visible} animationType="slide">
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.cancelText}>取消</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>添加食物</Text>
          <TouchableOpacity onPress={saveRecord}>
            <Text style={styles.saveText}>保存</Text>
          </TouchableOpacity>
        </View>

        {/* Search / food picker */}
        {!customMode ? (
          <>
            <TextInput
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
              placeholder="搜索食物或选择下方..."
              placeholderTextColor="#94a3b8"
            />
            <ScrollView style={styles.foodList} showsVerticalScrollIndicator={false}>
              {filteredFoods.map((food, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={[styles.foodItem, selectedFood?.name === food.name && styles.foodItemActive]}
                  onPress={() => {
                    setSelectedFood(food);
                    setSearch(food.name);
                  }}
                >
                  <View style={styles.foodInfo}>
                    <Text style={styles.foodItemName}>{food.name}</Text>
                    <Text style={styles.foodItemCat}>{food.cat}</Text>
                  </View>
                  <View style={styles.foodMacros}>
                    <Text style={styles.macroText}>P:{food.protein}g</Text>
                    <Text style={styles.macroText}>C:{food.carbs}g</Text>
                    <Text style={styles.macroText}>F:{food.fat}g</Text>
                  </View>
                  <Text style={styles.foodItemCal}>{food.cal} kcal</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity
              style={styles.switchBtn}
              onPress={() => { setCustomMode(true); setSelectedFood(null); }}
            >
              <Text style={styles.switchBtnText}>+ 自定义食物</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TextInput
              style={styles.input} value={customFood.name}
              onChangeText={(t) => setCustomFood((p) => ({ ...p, name: t }))}
              placeholder="食物名称" placeholderTextColor="#94a3b8"
            />
            <View style={styles.row}>
              <TextInput
                style={[styles.input, styles.halfInput]} value={customFood.cal}
                onChangeText={(t) => setCustomFood((p) => ({ ...p, cal: t }))}
                placeholder="热量/kcal" keyboardType="numeric" placeholderTextColor="#94a3b8"
              />
              <TextInput
                style={[styles.input, styles.halfInput]} value={weight}
                onChangeText={setWeight}
                placeholder="重量/g" keyboardType="numeric" placeholderTextColor="#94a3b8"
              />
            </View>
            <View style={styles.row}>
              <TextInput
                style={[styles.input, styles.thirdInput]} value={customFood.protein}
                onChangeText={(t) => setCustomFood((p) => ({ ...p, protein: t }))}
                placeholder="蛋白质/g" keyboardType="numeric" placeholderTextColor="#94a3b8"
              />
              <TextInput
                style={[styles.input, styles.thirdInput]} value={customFood.carbs}
                onChangeText={(t) => setCustomFood((p) => ({ ...p, carbs: t }))}
                placeholder="碳水/g" keyboardType="numeric" placeholderTextColor="#94a3b8"
              />
              <TextInput
                style={[styles.input, styles.thirdInput]} value={customFood.fat}
                onChangeText={(t) => setCustomFood((p) => ({ ...p, fat: t }))}
                placeholder="脂肪/g" keyboardType="numeric" placeholderTextColor="#94a3b8"
              />
            </View>
            <TouchableOpacity
              style={styles.switchBtn}
              onPress={() => setCustomMode(false)}
            >
              <Text style={styles.switchBtnText}>← 从食物库选择</Text>
            </TouchableOpacity>
          </>
        )}

        {/* Weight input for selected food */}
        {selectedFood && !customMode && (
          <View style={styles.weightBar}>
            <Text style={styles.weightLabel}>{selectedFood.name}</Text>
            <View style={styles.weightRow}>
              <TextInput
                style={[styles.input, { flex: 1 }]} value={weight}
                onChangeText={setWeight}
                placeholder="克数(g)" keyboardType="numeric" placeholderTextColor="#94a3b8"
              />
              <TouchableOpacity style={styles.addFoodBtn} onPress={addFood}>
                <Text style={styles.addFoodText}>加入</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {customMode && (
          <TouchableOpacity style={[styles.addFoodBtn, styles.fullWidthBtn]} onPress={addFood}>
            <Text style={styles.addFoodText}>加入列表</Text>
          </TouchableOpacity>
        )}

        {/* Added foods preview */}
        {addedFoods.length > 0 && (
          <View style={styles.addedSection}>
            <Text style={styles.addedTitle}>已添加 ({totalCal} kcal)</Text>
            {addedFoods.map((food, idx) => (
              <View key={idx} style={styles.addedRow}>
                <Text style={styles.addedName}>{food.name}</Text>
                <Text style={styles.addedWeight}>{food.weight}g</Text>
                <Text style={styles.addedCal}>{food.calories} kcal</Text>
                <TouchableOpacity onPress={() => setAddedFoods((p) => p.filter((_, i) => i !== idx))}>
                  <Text style={styles.removeText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#e2e8f0',
  },
  cancelText: { fontSize: 15, color: '#64748b' },
  headerTitle: { fontSize: 16, fontWeight: '600', color: '#0f172a' },
  saveText: { fontSize: 15, fontWeight: '600', color: '#10b981' },
  searchInput: {
    margin: 12, padding: 12, backgroundColor: '#ffffff', borderRadius: 12,
    borderWidth: 1, borderColor: '#e2e8f0', fontSize: 14, color: '#0f172a',
  },
  foodList: { flex: 1, paddingHorizontal: 12 },
  foodItem: {
    flexDirection: 'row', alignItems: 'center', padding: 12, marginVertical: 2,
    backgroundColor: '#ffffff', borderRadius: 10,
  },
  foodItemActive: { backgroundColor: '#ecfdf5', borderWidth: 1, borderColor: '#10b981' },
  foodInfo: { flex: 1 },
  foodItemName: { fontSize: 14, fontWeight: '500', color: '#334155' },
  foodItemCat: { fontSize: 11, color: '#94a3b8' },
  foodMacros: { flexDirection: 'row', gap: 6, marginRight: 10 },
  macroText: { fontSize: 10, color: '#94a3b8' },
  foodItemCal: { fontSize: 14, fontWeight: '600', color: '#f59e0b', width: 65, textAlign: 'right' },
  switchBtn: {
    marginHorizontal: 12, marginVertical: 8, padding: 12,
    backgroundColor: '#ffffff', borderRadius: 12, alignItems: 'center',
    borderWidth: 1, borderColor: '#e2e8f0', borderStyle: 'dashed',
  },
  switchBtnText: { fontSize: 14, color: '#10b981', fontWeight: '500' },
  input: {
    marginHorizontal: 8, marginTop: 8, padding: 12, backgroundColor: '#ffffff',
    borderRadius: 10, borderWidth: 1, borderColor: '#e2e8f0', fontSize: 14, color: '#0f172a',
  },
  row: { flexDirection: 'row', gap: 4 },
  halfInput: { flex: 1 },
  thirdInput: { flex: 1 },
  weightBar: {
    padding: 16, backgroundColor: '#ffffff', borderTopWidth: 1, borderTopColor: '#e2e8f0',
  },
  weightLabel: { fontSize: 14, color: '#64748b', marginBottom: 8 },
  weightRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  addFoodBtn: {
    backgroundColor: '#10b981', paddingHorizontal: 20, paddingVertical: 10,
    borderRadius: 10, marginRight: 8,
  },
  fullWidthBtn: { marginHorizontal: 8, marginTop: 8, alignItems: 'center' },
  addFoodText: { color: '#ffffff', fontSize: 14, fontWeight: '600' },
  addedSection: { padding: 12, backgroundColor: '#ffffff', borderTopWidth: 1, borderTopColor: '#e2e8f0', maxHeight: 200 },
  addedTitle: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 8 },
  addedRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, gap: 8 },
  addedName: { flex: 1, fontSize: 13, color: '#475569' },
  addedWeight: { fontSize: 12, color: '#94a3b8' },
  addedCal: { fontSize: 13, fontWeight: '600', color: '#f59e0b' },
  removeText: { fontSize: 16, color: '#ef4444', padding: 4 },
});
