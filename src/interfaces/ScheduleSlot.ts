export interface ScheduleSlot {
    time: string
    employeeId: number
    taskId: number
}

export type DailySchedule = ScheduleSlot[]