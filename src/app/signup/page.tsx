"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

const formSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters.",
  }),
});

export default function SignupPage() {
  const { toast } = useToast();
  const { signup } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    try {
      await signup(values.email, values.password);
      toast({
        title: "Account Created",
        description: "Welcome! You can now log in.",
      });
      router.push("/login");
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto max-w-lg px-4 py-12 md:py-20">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Create Your Account
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-muted-foreground">
          Join the GoldenAgeConnect community today.
        </p>
      </div>

      <div className="mt-12">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {error && <p className="text-center text-destructive">{error}</p>}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xl">Email Address</FormLabel>
                  <FormControl>
                    <Input placeholder="you@example.com" {...field} className="py-6 text-lg" />
                  </FormControl>
                  <FormMessage className="text-base" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xl">Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="Create a password (min. 6 characters)" {...field} className="py-6 text-lg" />
                  </FormControl>
                  <FormMessage className="text-base" />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" className="w-full py-7 text-xl gap-2" disabled={isLoading}>
              {isLoading && <Loader2 className="h-6 w-6 animate-spin" />}
              Create Account
            </Button>
          </form>
        </Form>
        <div className="mt-6 text-center text-lg">
          <p>
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-primary hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
