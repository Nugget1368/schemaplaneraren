// src/stores/scheduleDataStore.ts
import { defineStore } from 'pinia'
import { Role, type Employee, type Task } from '@/interfaces/Employee'

export const useScheduleDataStore = defineStore('scheduleData', {
    state: () => ({
        employees: [
            { id: 0, name: 'Anna', role: Role.Fastis },
            { id: 1, name: 'Björn', role: Role.Sekond },
            { id: 2, name: 'Carla', role: Role.Guide },
            { id: 3, name: 'David', role: Role.Logistic }
        ] as Employee[],
        tasks: [
            { id: 0, name: 'Kassa', allowedRoles: [Role.Fastis, Role.Sekond, Role.Guide], probability: 0.3, color: '#D3D3D3' },
            { id: 1, name: 'Insläpp', allowedRoles: [Role.Logistic, Role.Guide], probability: 0.6, color: '#DFFF00 ' },
            { id: 2, name: 'Huset', allowedRoles: [Role.Logistic, Role.Logistic], probability: 0.5, color: '#DFFF00 ' },
            { id: 3, name: 'Garderob', allowedRoles: [Role.Logistic, Role.Guide], probability: 0.4, color: '#FF5C00 ' }
        ] as Task[]
    }),
    getters: {
        getTasksForRole: (state) => {
            return (role: Role): Task[] =>
                state.tasks.filter(t =>
                    t.allowedRoles === 'all' || t.allowedRoles.includes(role)
                )
        },
        getEmployeeById: (state) => {
            return (id: number) => state.employees.find(e => e.id === id)
        },
        getTaskById: (state) => {
            return (id: number) => state.tasks.find(t => t.id === id)
        }
    }
})
