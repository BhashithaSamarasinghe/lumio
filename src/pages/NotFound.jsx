import { Link } from 'react-router'
import PageHeader from '../components/PageHeader.jsx'

function NotFound() {
  return (
    <>
      <PageHeader title="Page not found">This page doesn’t exist.</PageHeader>
      <Link to="/">Go to modules</Link>
    </>
  )
}

export default NotFound
