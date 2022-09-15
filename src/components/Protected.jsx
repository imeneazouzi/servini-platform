import { useProtected } from 'services/auth'

export default function Protected({ role, children }) {
  const { loading, is } = useProtected(role)

  if (loading) {
    return <div>Loading...</div>
  }

  if (!is) {
    return <div>Not authorized</div>
  }

  return children
}
