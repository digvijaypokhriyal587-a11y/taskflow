import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '../store/AuthContext';

const loginSchema = z.object({
  username: z.string().trim().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  async function onSubmit(values: LoginFormValues) {
    setSubmitError(null);
    try {
      await login(values);
      const state = location.state as { from?: string } | null;
      navigate(state?.from || '/tasks', { replace: true });
    } catch {
      setSubmitError('Invalid username or password. Check DummyJSON credentials.');
    }
  }

  return (
    <section className="auth-card">
      <h1>Sign in to TaskFlow</h1>
      <p className="hint">
        Tip: use a DummyJSON demo account (for example, <code>emilys</code>).
      </p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label htmlFor="username">Username</label>
          <input id="username" type="text" {...register('username')} />
          {errors.username && <p className="error-text">{errors.username.message}</p>}
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" {...register('password')} />
          {errors.password && <p className="error-text">{errors.password.message}</p>}
        </div>

        {submitError && <p className="error-text">{submitError}</p>}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in...' : 'Login'}
        </button>
      </form>
    </section>
  );
}