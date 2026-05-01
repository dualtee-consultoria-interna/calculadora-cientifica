import axios from 'axios'
import type { AngleUnit, CalculationResponse, HistoryEntry } from '@calc/shared/types/index'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  headers: { 'Content-Type': 'application/json' },
})

function handleError(err: unknown): never {
  if (axios.isAxiosError(err)) {
    const msg = (err.response?.data as { error?: string } | undefined)?.error
    throw new Error(msg ?? err.message)
  }
  throw err
}

async function post<T>(path: string, body: Record<string, unknown>): Promise<T> {
  try {
    const { data } = await http.post<T>(path, body)
    return data
  } catch (err) {
    return handleError(err)
  }
}

async function get<T>(path: string): Promise<T> {
  try {
    const { data } = await http.get<T>(path)
    return data
  } catch (err) {
    return handleError(err)
  }
}

async function del(path: string): Promise<void> {
  try {
    await http.delete(path)
  } catch (err) {
    handleError(err)
  }
}

export const ApiService = {
  add: (a: number, b: number) =>
    post<CalculationResponse>('/calc/add', { a, b }),

  subtract: (a: number, b: number) =>
    post<CalculationResponse>('/calc/subtract', { a, b }),

  multiply: (a: number, b: number) =>
    post<CalculationResponse>('/calc/multiply', { a, b }),

  divide: (a: number, b: number) =>
    post<CalculationResponse>('/calc/divide', { a, b }),

  sin: (value: number, unit: AngleUnit) =>
    post<CalculationResponse>('/sci/sin', { value, unit }),

  cos: (value: number, unit: AngleUnit) =>
    post<CalculationResponse>('/sci/cos', { value, unit }),

  tan: (value: number, unit: AngleUnit) =>
    post<CalculationResponse>('/sci/tan', { value, unit }),

  sqrt: (value: number) =>
    post<CalculationResponse>('/sci/sqrt', { value }),

  log: (value: number) =>
    post<CalculationResponse>('/sci/log', { value }),

  power: (base: number, exp: number, unit: AngleUnit) =>
    post<CalculationResponse>('/sci/power', { base, exp, unit }),

  getHistory: () =>
    get<HistoryEntry[]>('/history'),

  addHistory: (operation: string, operands: number[], result: number) =>
    post<HistoryEntry>('/history', { operation, operands, result }),

  clearHistory: () =>
    del('/history'),
}
