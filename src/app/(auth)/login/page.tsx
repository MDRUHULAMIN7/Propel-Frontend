import Link from 'next/link';
import { Metadata } from 'next';
import { LoginForm } from '@/components/modules/auth/login-form';
import { DemoLoginButtons } from '@/components/modules/auth/demo-login-buttons';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ROUTES } from '@/constants/routes';

export const metadata: Metadata = { title: 'Login' };

export default function LoginPage() {
  return (
    <Card className="shadow-lg">
      <CardHeader className="text-center">
        <div className="mx-auto w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-3">
          <span className="text-primary-foreground font-bold text-xl">P</span>
        </div>
        <CardTitle className="text-2xl">Welcome back</CardTitle>
        <CardDescription>Sign in to your Propel account</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <LoginForm />

        <div className="relative">
          <Separator />
          <span className="absolute inset-x-0 -top-2.5 text-center text-xs text-muted-foreground">
            <span className="bg-card px-2">Or try a demo account</span>
          </span>
        </div>

        <DemoLoginButtons />
      </CardContent>

      <CardFooter className="justify-center">
        <p className="text-sm text-muted-foreground">
          Don&apos;t have an account?{' '}
          <Link href={ROUTES.REGISTER} className="text-primary font-medium hover:underline">
            Sign up
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
