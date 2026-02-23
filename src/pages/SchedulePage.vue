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
    console.log(schedule)
}

</script>

<template>
    <div>
        <button @click="generate">
            Generera schema
        </button>
        <table class="schedule-table">
            <thead>
                <tr>
                    <th>Anställd</th>
                    <th v-for="slot in scheduleStore.dailySchedule" :key="slot.time">
                        {{ slot.time }}
                    </th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(employee, index) in dataStore.employees" :key="employee.id">
                    <td :class="'row'">({{ employee.role }}) {{ dataStore.getEmployeeById(employee.id)?.name }}</td>
                    <td v-for="slot in scheduleStore.dailySchedule" :key="slot.time">
                        <div v-for="task in slot.tasks" :key="task.taskId" :style="{ backgroundColor: dataStore.getTaskById(task.taskId)?.color }">
                            <span v-if="task.employeeId === employee.id">
                                {{ dataStore.getTaskById(task.taskId)?.name }}
                            </span>
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<style scoped>
.time-row {
    margin-bottom: 1rem;
}

.row {
    display: flex;
    gap: 1rem;
    flex-flow: row nowrap;
    flex: 1;
}

td {
    border: 1px solid black;
    padding: 0.5rem;
    text-align: center;
}
td{
    padding: 0;
    height: fit-content;
}
</style>
