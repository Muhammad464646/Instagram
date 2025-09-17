import axios from 'axios'
import { create } from 'zustand'

export interface User {
	id: number
	name: string
	status: boolean
}

interface CounterStore {
	data: User[]
	getData: () => Promise<void>
}

export const api = 'http://37.27.29.18:8003/Post/add-post'

export const useCounter = create<CounterStore>((set) => ({
	data: [],
	getData: async (formdata) => {
		try {
			await axios.add<User[]>(api,formdata)
			set({ data })
		} catch (error) {
			console.error(error)
		}
	}
}))