import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { deleteStudent, listStudents } from '../api/students'

export default function StudentsList() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['students', 0, 10],
    queryFn: () => listStudents(0, 10)
  })

  if (isLoading) return <p>Loading...</p>
  if (error) return <p>Error loading students.</p>

  return (
    <div>
      <table border={1} cellPadding={8} style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Enrollment</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data?.content.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.firstName}</td>
              <td>{s.lastName}</td>
              <td>{s.email}</td>
              <td>{new Date(s.enrollmentDate).toLocaleDateString()}</td>
              <td>
                <Link to={`/students/${s.id}`}>Edit</Link>
                {' | '}
                <button onClick={async () => { await deleteStudent(s.id!); refetch() }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
