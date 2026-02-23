<script setup lang="ts">
import { computed } from 'vue'
import { useScheduler } from '@/composables/useScheduler'
import { useScheduleStore } from '@/stores/scheduleStore'
import { useScheduleDataStore } from '@/stores/scheduleDataStore'

const scheduler = useScheduler({
    startHour: 8,
    endHour: 19,
    slotLengthMinutes: 30
})

const scheduleStore = useScheduleStore()
const dataStore = useScheduleDataStore()

function generate() {
    const schedule = scheduler.generateDailySchedule()
    scheduleStore.setSchedule(schedule)
}

const groupedByTime = computed(() => {
    const map = new Map<string, typeof scheduleStore.dailySchedule>()
    for (const slot of scheduleStore.dailySchedule) {
        if (!map.has(slot.time)) {
            map.set(slot.time, [])
        }
        map.get(slot.time)!.push(slot)
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b))
})
</script>

<template>
    <div>
        <button @click="generate">
            Generera schema
        </button>

        <div v-if="groupedByTime.length">
            <div v-for="[time, slots] in groupedByTime" :key="time" class="time-row">
                <h3>{{ time }}</h3>
                <ul>
                    <li v-for="slot in slots" :key="slot.employeeId + slot.time">
                        {{
                            dataStore.getEmployeeById(slot.employeeId)?.name
                        }}
                        :
                        {{
                            dataStore.getTaskById(slot.taskId)?.name
                        }}
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>

<style scoped>
.time-row {
    margin-bottom: 1rem;
}
</style>
