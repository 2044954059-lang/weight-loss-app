// Common Chinese food database: per 100g (calories in kcal, macros in grams)
const FOODS = [
  // 主食 Staples
  { name: '白米饭', cal: 116, protein: 2.6, carbs: 25.9, fat: 0.3, cat: '主食' },
  { name: '馒头', cal: 223, protein: 7.0, carbs: 44.2, fat: 1.1, cat: '主食' },
  { name: '面条(煮)', cal: 110, protein: 3.5, carbs: 22.0, fat: 0.5, cat: '主食' },
  { name: '全麦面包', cal: 246, protein: 10.5, carbs: 43.0, fat: 3.8, cat: '主食' },
  { name: '小米粥', cal: 46, protein: 1.4, carbs: 8.4, fat: 0.7, cat: '主食' },
  { name: '红薯', cal: 86, protein: 1.6, carbs: 20.1, fat: 0.1, cat: '主食' },
  { name: '玉米', cal: 112, protein: 4.0, carbs: 22.8, fat: 1.2, cat: '主食' },
  { name: '燕麦片', cal: 377, protein: 13.5, carbs: 66.3, fat: 6.7, cat: '主食' },
  { name: '饺子(煮)', cal: 160, protein: 6.5, carbs: 22.0, fat: 4.5, cat: '主食' },
  { name: '包子(猪肉)', cal: 226, protein: 8.0, carbs: 28.0, fat: 8.5, cat: '主食' },

  // 肉类 Meat
  { name: '鸡胸肉', cal: 133, protein: 31.0, carbs: 0, fat: 1.2, cat: '肉类' },
  { name: '鸡腿肉', cal: 181, protein: 19.5, carbs: 0, fat: 11.0, cat: '肉类' },
  { name: '猪瘦肉', cal: 143, protein: 20.3, carbs: 1.5, fat: 6.2, cat: '肉类' },
  { name: '猪排骨', cal: 264, protein: 16.7, carbs: 0, fat: 23.0, cat: '肉类' },
  { name: '牛肉(瘦)', cal: 106, protein: 20.2, carbs: 1.2, fat: 2.3, cat: '肉类' },
  { name: '牛腩', cal: 195, protein: 17.0, carbs: 0, fat: 14.0, cat: '肉类' },
  { name: '羊肉', cal: 203, protein: 19.0, carbs: 0, fat: 14.1, cat: '肉类' },
  { name: '猪五花肉', cal: 339, protein: 13.0, carbs: 0, fat: 32.0, cat: '肉类' },

  // 水产 Seafood
  { name: '三文鱼', cal: 139, protein: 17.2, carbs: 0, fat: 7.8, cat: '水产' },
  { name: '虾仁', cal: 48, protein: 11.0, carbs: 0, fat: 0.2, cat: '水产' },
  { name: '带鱼', cal: 127, protein: 17.7, carbs: 0, fat: 6.2, cat: '水产' },
  { name: '鲫鱼', cal: 108, protein: 17.1, carbs: 3.8, fat: 3.2, cat: '水产' },
  { name: '鱿鱼', cal: 92, protein: 17.0, carbs: 2.0, fat: 1.6, cat: '水产' },

  // 蛋奶 Eggs & Dairy
  { name: '鸡蛋(煮)', cal: 151, protein: 12.1, carbs: 1.6, fat: 10.5, cat: '蛋奶' },
  { name: '鸡蛋(炒)', cal: 196, protein: 12.4, carbs: 2.0, fat: 15.0, cat: '蛋奶' },
  { name: '牛奶(全脂)', cal: 61, protein: 3.0, carbs: 4.7, fat: 3.2, cat: '蛋奶' },
  { name: '酸奶(原味)', cal: 72, protein: 3.5, carbs: 9.3, fat: 2.5, cat: '蛋奶' },
  { name: '奶酪', cal: 328, protein: 25.7, carbs: 3.5, fat: 23.5, cat: '蛋奶' },

  // 豆制品 Soy
  { name: '嫩豆腐', cal: 50, protein: 4.8, carbs: 1.9, fat: 2.5, cat: '豆制品' },
  { name: '老豆腐', cal: 87, protein: 9.2, carbs: 2.3, fat: 4.8, cat: '豆制品' },
  { name: '豆浆', cal: 14, protein: 1.4, carbs: 1.0, fat: 0.5, cat: '豆制品' },
  { name: '毛豆', cal: 131, protein: 12.0, carbs: 10.5, fat: 5.7, cat: '豆制品' },

  // 蔬菜 Vegetables
  { name: '西兰花', cal: 36, protein: 4.1, carbs: 4.5, fat: 0.6, cat: '蔬菜' },
  { name: '番茄', cal: 19, protein: 0.9, carbs: 3.5, fat: 0.2, cat: '蔬菜' },
  { name: '黄瓜', cal: 16, protein: 0.7, carbs: 2.9, fat: 0.1, cat: '蔬菜' },
  { name: '菠菜', cal: 28, protein: 2.6, carbs: 4.5, fat: 0.4, cat: '蔬菜' },
  { name: '生菜', cal: 15, protein: 1.4, carbs: 2.1, fat: 0.2, cat: '蔬菜' },
  { name: '白菜', cal: 17, protein: 1.5, carbs: 2.6, fat: 0.2, cat: '蔬菜' },
  { name: '胡萝卜', cal: 37, protein: 1.0, carbs: 8.8, fat: 0.2, cat: '蔬菜' },
  { name: '土豆', cal: 81, protein: 2.0, carbs: 17.8, fat: 0.1, cat: '蔬菜' },
  { name: '青椒', cal: 22, protein: 1.0, carbs: 4.6, fat: 0.2, cat: '蔬菜' },
  { name: '南瓜', cal: 22, protein: 0.7, carbs: 5.3, fat: 0.1, cat: '蔬菜' },

  // 水果 Fruits
  { name: '苹果', cal: 53, protein: 0.4, carbs: 13.5, fat: 0.2, cat: '水果' },
  { name: '香蕉', cal: 93, protein: 1.4, carbs: 20.8, fat: 0.2, cat: '水果' },
  { name: '橙子', cal: 48, protein: 0.8, carbs: 11.8, fat: 0.1, cat: '水果' },
  { name: '葡萄', cal: 45, protein: 0.5, carbs: 10.8, fat: 0.2, cat: '水果' },
  { name: '西瓜', cal: 31, protein: 0.6, carbs: 6.8, fat: 0.1, cat: '水果' },
  { name: '草莓', cal: 32, protein: 0.7, carbs: 7.7, fat: 0.3, cat: '水果' },
  { name: '蓝莓', cal: 57, protein: 0.7, carbs: 14.5, fat: 0.3, cat: '水果' },

  // 零食/饮品 Snacks & Drinks
  { name: '炒菜油(一勺)', cal: 120, protein: 0, carbs: 0, fat: 13.6, cat: '调料' },
  { name: '花生', cal: 313, protein: 12.0, carbs: 13.0, fat: 25.4, cat: '零食' },
  { name: '核桃', cal: 646, protein: 14.9, carbs: 13.7, fat: 58.8, cat: '零食' },
  { name: '可乐', cal: 43, protein: 0, carbs: 10.6, fat: 0, cat: '饮品' },
  { name: '果汁', cal: 46, protein: 0.4, carbs: 10.8, fat: 0.1, cat: '饮品' },
];

export default FOODS;

export const MEAL_TYPES = [
  { key: 'breakfast', name: '早餐' },
  { key: 'lunch', name: '午餐' },
  { key: 'dinner', name: '晚餐' },
  { key: 'snack', name: '加餐' },
];
