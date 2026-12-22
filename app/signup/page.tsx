import AuthForm from '@/components/AuthForm';
import { signup } from '@/lib/actions';

export default function SignupPage() {
  return <AuthForm title="Sign up" action={signup} />;
}