import SocialLogin from "@/components/social-login";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function SignInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 p-5">
      <Card className="w-full max-w-md shadow-sm">
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-3xl font-bold">
            Welcome Back
          </CardTitle>

          <CardDescription>
            Sign in to your account using your preferred provider.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <SocialLogin />

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Protected by Better Auth
          </p>
        </CardContent>
      </Card>
    </main>
  );
}