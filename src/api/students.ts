import { api } from './client'

export interface Student {
  id?: number
  firstName: string
  lastName: string
  email: string
  enrollmentDate: string
}

export interface Page<T> {
  content: T[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}

export async function listStudents(page = 0, size = 10) {
  const { data } = await api.get<Page<Student>>(`/students`, { params: { page, size } })
  return data
}

export async function getStudent(id: number) {
  const { data } = await api.get<Student>(`/students/${id}`)
  return data
}

export async function createStudent(student: Student) {
  const { data } = await api.post<Student>(`/students`, student)
  return data
}

export async function updateStudent(id: number, student: Student) {
  const { data } = await api.put<Student>(`/students/${id}`, student)
  return data
}

export async function deleteStudent(id: number) {
  await api.delete(`/students/${id}`)
}
