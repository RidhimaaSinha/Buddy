import AuthForm from '@/components/AuthForm';
import { login } from '@/lib/actions';
import Link from 'next/link';

export default function LoginPage() {
  return <>
  <AuthForm title="Log in" action={login} />;
  <p className="text-sm text-muted">
    New here?{' '}
    <Link href="/signup" className="text-accent underline-offset-4 hover:underline">
      Create an account
    </Link>
  </p>
  </>
}