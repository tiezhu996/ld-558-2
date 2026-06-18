export enum CarbonCategory {
  TRANSPORT = 'TRANSPORT',
  DIET = 'DIET',
  ELECTRICITY = 'ELECTRICITY',
  WATER = 'WATER',
  SHOPPING = 'SHOPPING'
}

export enum WasteType {
  RECYCLABLE = 'RECYCLABLE',
  HAZARDOUS = 'HAZARDOUS',
  WET = 'WET',
  DRY = 'DRY'
}

export enum ProjectStatus {
  UPCOMING = 'UPCOMING',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED'
}

export enum SuggestionType {
  LOW_CARBON_COMMUTE = 'LOW_CARBON_COMMUTE',
  OFF_PEAK_ELECTRICITY = 'OFF_PEAK_ELECTRICITY',
  GREEN_CONSUMPTION = 'GREEN_CONSUMPTION'
}

export const CarbonCategoryLabel: Record<CarbonCategory, string> = {
  [CarbonCategory.TRANSPORT]: '交通',
  [CarbonCategory.DIET]: '饮食',
  [CarbonCategory.ELECTRICITY]: '用电',
  [CarbonCategory.WATER]: '用水',
  [CarbonCategory.SHOPPING]: '购物'
};

export const WasteTypeLabel: Record<WasteType, string> = {
  [WasteType.RECYCLABLE]: '可回收',
  [WasteType.HAZARDOUS]: '有害',
  [WasteType.WET]: '湿垃圾',
  [WasteType.DRY]: '干垃圾'
};

export const ProjectStatusLabel: Record<ProjectStatus, string> = {
  [ProjectStatus.UPCOMING]: '即将开始',
  [ProjectStatus.ACTIVE]: '进行中',
  [ProjectStatus.COMPLETED]: '已完成'
};

export const SuggestionText: Record<SuggestionType, string> = {
  [SuggestionType.LOW_CARBON_COMMUTE]: '优先选择轨道交通与步行通勤，降低交通碳排放。',
  [SuggestionType.OFF_PEAK_ELECTRICITY]: '将高峰用电设备迁移到低碳时段，践行错峰用电。',
  [SuggestionType.GREEN_CONSUMPTION]: '优先选购环保认证产品，践行绿色消费理念。'
};

