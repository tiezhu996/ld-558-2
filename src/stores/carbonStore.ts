import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import { CarbonCategory, SuggestionType, SuggestionText } from '@/constants/enums';
import { MonthlyReductionTarget } from '@/constants/carbon-factors';
import { createCarbonMock, createRealtimeCarbon } from '@/mock/carbonMock';
import { recordAuditLog } from '@/utils/audit-log';
import { toMonth } from '@/utils/format';
import type { CarbonCategorySummary, CarbonFootprint, CarbonMonthlySummary } from '@/types/carbon';

export const useCarbonStore = defineStore('carbon', () => {
  const footprints = ref<CarbonFootprint[]>(createCarbonMock());
  const realtimeAmount = ref(1286.4);

  const totalAmount = computed(() => footprints.value.reduce((sum, item) => sum + item.amount, 0));
  const targetProgress = computed(() => Math.min(100, (MonthlyReductionTarget / realtimeAmount.value) * 100));

  const monthlySummary = computed<CarbonMonthlySummary[]>(() => {
    const map = new Map<string, number>();
    footprints.value.forEach((item) => map.set(toMonth(item.date), (map.get(toMonth(item.date)) || 0) + item.amount));
    return [...map.entries()].map(([month, amount]) => ({ month, amount: Number(amount.toFixed(1)) }));
  });

  const categorySummary = computed<CarbonCategorySummary[]>(() =>
    Object.values(CarbonCategory).map((category) => ({
      category,
      amount: Number(
        footprints.value.filter((item) => item.category === category).reduce((sum, item) => sum + item.amount, 0).toFixed(1)
      )
    }))
  );

  const recentThreeMonthsSummary = computed<CarbonCategorySummary[]>(() => {
    const months = monthlySummary.value.map((item) => item.month).sort().slice(-3);
    const filtered = footprints.value.filter((item) => months.includes(toMonth(item.date)));
    return Object.values(CarbonCategory).map((category) => ({
      category,
      amount: Number(
        filtered.filter((item) => item.category === category).reduce((sum, item) => sum + item.amount, 0).toFixed(1)
      )
    }));
  });

  const reductionSuggestions = computed<string[]>(() => {
    const sorted = [...recentThreeMonthsSummary.value].sort((a, b) => b.amount - a.amount);
    const categoryToSuggestion: Record<CarbonCategory, SuggestionType> = {
      [CarbonCategory.TRANSPORT]: SuggestionType.LOW_CARBON_COMMUTE,
      [CarbonCategory.ELECTRICITY]: SuggestionType.OFF_PEAK_ELECTRICITY,
      [CarbonCategory.SHOPPING]: SuggestionType.GREEN_CONSUMPTION,
      [CarbonCategory.DIET]: SuggestionType.LOW_CARBON_COMMUTE,
      [CarbonCategory.WATER]: SuggestionType.OFF_PEAK_ELECTRICITY
    };
    const suggestions: string[] = [];
    const usedTypes = new Set<SuggestionType>();
    for (const item of sorted) {
      const type = categoryToSuggestion[item.category];
      if (!usedTypes.has(type)) {
        suggestions.push(SuggestionText[type]);
        usedTypes.add(type);
      }
      if (suggestions.length >= 3) break;
    }
    const allTypes = Object.values(SuggestionType);
    for (const type of allTypes) {
      if (suggestions.length >= 3) break;
      if (!usedTypes.has(type)) {
        suggestions.push(SuggestionText[type]);
        usedTypes.add(type);
      }
    }
    return suggestions;
  });

  function addFootprint(record: CarbonFootprint): void {
    footprints.value.unshift(record);
    recordAuditLog({
      operator: record.userId,
      action: 'CARBON_RECORD',
      detail: record
    });
  }

  function tickRealtime(): void {
    realtimeAmount.value = createRealtimeCarbon(realtimeAmount.value);
  }

  return {
    footprints,
    realtimeAmount,
    totalAmount,
    targetProgress,
    monthlySummary,
    categorySummary,
    recentThreeMonthsSummary,
    reductionSuggestions,
    addFootprint,
    tickRealtime
  };
});

