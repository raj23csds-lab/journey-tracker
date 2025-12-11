import { useState } from 'react';
import api from '../api';

export default function Auth() {
  const [mode, setMode] = useState<'login'|'register'>('login');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const url = mode === 'login' ? '/auth/login' : '/auth/register';
      const body = mode === 'login' ? { email, password } : { email, name, password };
      const { data } = await api.post(url, body);
      localStorage.setItem('token', data.token);
      location.href = '/';
    } catch (e: any) {
      setError(e.response?.data?.error || 'Request failed');
    }
  }

  return (
    <div className="bg-white p-6 rounded shadow max-w-md mx-auto">
      <h1 className="text-xl font-semibold mb-4">{mode === 'login' ? 'Login' : 'Register'}</h1>
      {error && <div className="text-red-600 text-sm mb-2">{error}</div>}
      <form onSubmit={submit} className="space-y-3">
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input className="border rounded p-2 w-full" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        {mode==='register' && (
          <div>
            <label className="block text-sm mb-1">Name</label>
            <input className="border rounded p-2 w-full" value={name} onChange={e=>setName(e.target.value)} required />
          </div>
        )}
        <div>
          <label className="block text-sm mb-1">Password</label>
          <input className="border rounded p-2 w-full" type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={6} />
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          {mode==='login' ? 'Login' : 'Create account'}
        </button>
      </form>
      <button className="text-sm mt-3 text-blue-600" onClick={()=>setMode(mode==='login'?'register':'login')}>
        {mode==='login' ? 'Need an account? Register' : 'Have an account? Login'}
      </button>
    </div>
  );
}
