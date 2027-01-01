import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section className="empty-page">
      <h1>404</h1>
      <p>That page does not exist.</p>
      <Link to="/tasks">Back to Tasks</Link>
    </section>
  );
}