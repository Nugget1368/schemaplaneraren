// src/composables/useScheduler.ts
import { computed } from 'vue'
import type { Employee, Task } from '@/interfaces/Employee'
import type { ScheduleSlot, DailySchedule } from '@/interfaces/ScheduleSlot'
import { useScheduleDataStore } from '@/stores/scheduleDataStore'

interface UseSchedulerOptions {
    startHour?: number
    endHour?: number
    slotLengthMinutes?: number
}

export function useScheduler(options: UseSchedulerOptions = {}) {
    const {
        startHour = 8,
        endHour = 19,
        slotLengthMinutes = 60
    } = options

    const dataStore = useScheduleDataStore()

    const generateTimeSlots = () => {
        const slots: string[] = []
        let current = startHour * 60
        const end = endHour * 60
        while (current < end) {
            const hours = Math.floor(current / 60).toString().padStart(2, '0')
            const minutes = (current % 60).toString().padStart(2, '0')
            slots.push(`${hours}:${minutes}`)
            current += slotLengthMinutes
        }
        console.log("Generated time slots: ", slots)
        return slots
    }

    function getWeightedTaskForEmployee(employee: Employee): Task | null | undefined {
        const available = dataStore.getTasksForRole(employee.role)
        if (!available.length) return null

        // Enkel viktning baserad på baseProbability
        const weighted: Task[] = available.flatMap(task => {
            const weight = Math.max(1, Math.round((task.probability ?? 0.5) * 10))
            return Array(weight).fill(task)
        })

        const index = Math.floor(Math.random() * weighted.length)
        return weighted[index]
    }

    function createSlot(employee: Employee): Task | null {
        const task = getWeightedTaskForEmployee(employee)
        if (!task)
            return null
        return task
    }


    function generateDailySchedule(): DailySchedule {
        const schedule: ScheduleSlot[] = []
        const timeSlots = generateTimeSlots()
        timeSlots.forEach(time => {
            dataStore.employees.forEach(employee => {
                const t = createSlot(employee)
                if (t) {
                    if (schedule.some(s => s.time === time)) {
                        const slot = schedule.find(s => s.time === time)
                        slot?.tasks.push({ employeeId: employee.id, taskId: t.id })
                    } else {
                        schedule.push({
                            time,
                            tasks: [{ employeeId: employee.id, taskId: t.id }],
                        })
                    }
                }
            })
        })
        return schedule
    }

    return {
        // generateTimeSlots,
        generateDailySchedule
    }
}
