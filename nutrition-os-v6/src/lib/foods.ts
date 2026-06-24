import type { FoodItem } from "./types";

export const FOODS: FoodItem[] = [
  { id: "pechuga-pollo", name: "Pechuga de pollo", category: "Pollo", group: "protein", baseLabel: "100 g", unit: "g", kcal: 120, protein: 23, carbs: 0, fat: 2, sodium: 65, fiber: 0 },
  { id: "milanesa-pollo", name: "Milanesa de pollo", category: "Pollo", group: "protein", baseLabel: "100 g", unit: "g", kcal: 118, protein: 23, carbs: 0, fat: 2, sodium: 65, fiber: 0 },
  { id: "huevo", name: "Huevo", category: "Huevo", group: "protein", baseLabel: "1 pza", unit: "piece", kcal: 72, protein: 6.3, carbs: 0.4, fat: 4.8, sodium: 70, fiber: 0 },
  { id: "bistec-res", name: "Bistec de res", category: "Res", group: "protein", baseLabel: "100 g", unit: "g", kcal: 150, protein: 21, carbs: 0, fat: 7, sodium: 60, fiber: 0 },
  { id: "milanesa-res", name: "Milanesa de res", category: "Res", group: "protein", baseLabel: "100 g", unit: "g", kcal: 145, protein: 22, carbs: 0, fat: 6, sodium: 58, fiber: 0 },
  { id: "lomo-cerdo", name: "Lomo de cerdo", category: "Cerdo", group: "protein", baseLabel: "100 g", unit: "g", kcal: 145, protein: 21, carbs: 0, fat: 6, sodium: 55, fiber: 0 },
  { id: "yogurt-griego", name: "Yogurt griego", category: "Lácteos", group: "protein", baseLabel: "100 g", unit: "g", kcal: 75, protein: 10, carbs: 4, fat: 1.5, sodium: 45, fiber: 0 },
  { id: "atun-agua", name: "Atún en agua", category: "Pescado", group: "protein", baseLabel: "100 g", unit: "g", kcal: 105, protein: 24, carbs: 0, fat: 0.8, sodium: 280, fiber: 0 },

  { id: "arroz-crudo", name: "Arroz (crudo)", category: "Cereales", group: "carbs", baseLabel: "100 g", unit: "g", kcal: 365, protein: 7, carbs: 80, fat: 0.7, sodium: 5, fiber: 1.3 },
  { id: "tortilla-maiz", name: "Tortilla de maíz", category: "Tortillas", group: "carbs", baseLabel: "1 pza", unit: "piece", kcal: 64, protein: 1.7, carbs: 13.6, fat: 0.8, sodium: 12, fiber: 1.5 },
  { id: "tortilla-harina", name: "Tortilla de harina", category: "Tortillas", group: "carbs", baseLabel: "1 pza", unit: "piece", kcal: 140, protein: 4, carbs: 23, fat: 3.5, sodium: 300, fiber: 1.2 },
  { id: "bolillo", name: "Bolillo", category: "Pan", group: "carbs", baseLabel: "1 pza", unit: "piece", kcal: 190, protein: 6, carbs: 38, fat: 1.5, sodium: 320, fiber: 2 },
  { id: "papa", name: "Papa", category: "Tubérculos", group: "carbs", baseLabel: "100 g", unit: "g", kcal: 77, protein: 2, carbs: 17, fat: 0.1, sodium: 6, fiber: 2.2 },
  { id: "camote", name: "Camote", category: "Tubérculos", group: "carbs", baseLabel: "100 g", unit: "g", kcal: 86, protein: 1.6, carbs: 20, fat: 0.1, sodium: 55, fiber: 3 },
  { id: "platano", name: "Plátano", category: "Fruta", group: "carbs", baseLabel: "100 g", unit: "g", kcal: 89, protein: 1.1, carbs: 23, fat: 0.3, sodium: 1, fiber: 2.6 },
  { id: "avena", name: "Avena (cruda)", category: "Cereales", group: "carbs", baseLabel: "100 g", unit: "g", kcal: 389, protein: 17, carbs: 66, fat: 7, sodium: 2, fiber: 10.6 },

  { id: "aguacate", name: "Aguacate", category: "Grasas", group: "fat", baseLabel: "100 g", unit: "g", kcal: 160, protein: 2, carbs: 9, fat: 15, sodium: 7, fiber: 6.7 },
  { id: "aceite-oliva", name: "Aceite de oliva", category: "Grasas", group: "fat", baseLabel: "100 g", unit: "g", kcal: 884, protein: 0, carbs: 0, fat: 100, sodium: 0, fiber: 0 },
  { id: "cacahuate", name: "Cacahuate", category: "Grasas", group: "fat", baseLabel: "100 g", unit: "g", kcal: 567, protein: 26, carbs: 16, fat: 49, sodium: 18, fiber: 8.5 },
  { id: "queso-panela", name: "Queso panela", category: "Quesos", group: "fat", baseLabel: "100 g", unit: "g", kcal: 230, protein: 18, carbs: 3, fat: 16, sodium: 620, fiber: 0 },

  { id: "nopales", name: "Nopales", category: "Verduras", group: "veg", baseLabel: "100 g", unit: "g", kcal: 16, protein: 1.3, carbs: 3.3, fat: 0.1, sodium: 21, fiber: 2.2 },
  { id: "brocoli", name: "Brócoli", category: "Verduras", group: "veg", baseLabel: "100 g", unit: "g", kcal: 34, protein: 2.8, carbs: 7, fat: 0.4, sodium: 33, fiber: 2.6 },
  { id: "pepino", name: "Pepino", category: "Verduras", group: "veg", baseLabel: "100 g", unit: "g", kcal: 15, protein: 0.7, carbs: 3.6, fat: 0.1, sodium: 2, fiber: 0.5 },
  { id: "jitomate", name: "Jitomate", category: "Verduras", group: "veg", baseLabel: "100 g", unit: "g", kcal: 18, protein: 0.9, carbs: 3.9, fat: 0.2, sodium: 5, fiber: 1.2 },
  { id: "espinaca", name: "Espinaca", category: "Verduras", group: "veg", baseLabel: "100 g", unit: "g", kcal: 23, protein: 2.9, carbs: 3.6, fat: 0.4, sodium: 79, fiber: 2.2 },

  { id: "agua", name: "Agua", category: "Hidratación", group: "water", baseLabel: "100 ml", unit: "g", kcal: 0, protein: 0, carbs: 0, fat: 0, sodium: 0, fiber: 0, isWater: true },
  { id: "sal", name: "Sal", category: "Sodio", group: "water", baseLabel: "1 g", unit: "piece", kcal: 0, protein: 0, carbs: 0, fat: 0, sodium: 393, fiber: 0 },
];

export const foodById = (id: string): FoodItem | undefined => FOODS.find((f) => f.id === id);
export const CATEGORIES = [...new Set(FOODS.map((f) => f.category))];
