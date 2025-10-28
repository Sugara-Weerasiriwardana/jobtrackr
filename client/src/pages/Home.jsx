import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Welcome to JobTrackr</h1>
      <p><Link to="/login">Login</Link> or <Link to="/signup">Sign Up</Link></p>
    </div>
  );
}
