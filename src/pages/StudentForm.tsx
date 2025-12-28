import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createStudent, getStudent, updateStudent } from '../api/students'
import { useNavigate, useParams } from 'react-router-dom'

const schema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  enrollmentDate: z.string()
})

type FormData = z.infer<typeof schema>

export default function StudentForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const qc = useQueryClient()
  const isEdit = !!id

  const { data } = useQuery({
    queryKey: ['student', id],
    queryFn: () => getStudent(Number(id)),
    enabled: isEdit
  })

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    values: data ? {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      enrollmentDate: data.enrollmentDate.substring(0, 10)
    } : undefined
  })

  const mutation = useMutation({
    mutationFn: async (values: FormData) => {
      if (isEdit) return updateStudent(Number(id), { ...values })
      return createStudent(values)
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['students'] })
      navigate('/')
    }
  })

  return (
    <form onSubmit={handleSubmit(values => mutation.mutate(values))} style={{ display: 'grid', gap: 8, maxWidth: 420 }}>
      <label>First Name<input {...register('firstName')} /></label>
      {errors.firstName && <span>Required</span>}

      <label>Last Name<input {...register('lastName')} /></label>
      {errors.lastName && <span>Required</span>}

      <label>Email<input type="email" {...register('email')} /></label>
      {errors.email && <span>Invalid email</span>}

      <label>Enrollment Date<input type="date" {...register('enrollmentDate')} /></label>

      <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit">{isEdit ? 'Update' : 'Create'}</button>
        <button type="button" onClick={() => reset()}>Reset</button>
      </div>
    </form>
  )
}
