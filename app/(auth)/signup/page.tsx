import AuthForm from '@/components/AuthForm';
import { signup } from '@/lib/actions';
import Link from 'next/link';

export default function SignupPage() {
  return <>
  < AuthForm title="Sign up" action={signup} />;
    <p className="text-sm text-muted">
      Already have an account?{' '}
      <Link href="/login" className="text-accent underline-offset-4 hover:underline">
        Log in
      </Link>
    </p>
</>
}