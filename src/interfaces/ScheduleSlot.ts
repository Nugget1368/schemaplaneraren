export interface ScheduleSlot {
    time: string
    tasks: [
        {
            employeeId: number
            taskId: number
        }
    ]
}

export type DailySchedule = ScheduleSlot[]