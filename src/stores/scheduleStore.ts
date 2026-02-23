// src/stores/scheduleStore.ts
import { defineStore } from 'pinia'
import type { DailySchedule } from '@/interfaces/ScheduleSlot'

export const useScheduleStore = defineStore('schedule', {
  state: () => ({
    dailySchedule: [] as DailySchedule
  }),
  actions: {
    setSchedule(schedule: DailySchedule) {
      this.dailySchedule = schedule
    },
    clearSchedule() {
      this.dailySchedule = []
    }
  }
})
