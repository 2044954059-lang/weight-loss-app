/**
 * BMR (Mifflin-St Jeor equation)
 */
export function calculateBMR(gender, weight, height, age) {
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  }
  return 10 * weight + 6.25 * height - 5 * age - 161;
}

/**
 * TDEE = BMR × activity multiplier
 */
export function calculateTDEE(bmr, activityLevel) {
  const multipliers = { sedentary: 1.2, light: 1.375, moderate: 1.55, heavy: 1.725 };
  return Math.round(bmr * (multipliers[activityLevel] || 1.2));
}

/**
 * Weight-loss calorie budget = TDEE - 500
 */
export function calculateBudget(tdee) {
  return Math.max(1200, tdee - 500);
}

/**
 * Calories burned = MET × weight(kg) × duration(hours)
 */
export function calculateExerciseCalories(met, weight, durationMin) {
  return Math.round(met * weight * (durationMin / 60));
}
