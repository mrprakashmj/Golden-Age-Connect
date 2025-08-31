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
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useState, useTransition } from "react";
import { Loader2, Mail } from "lucide-react";
import { handleNewsletterSubscribe } from "@/app/actions";

const formSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address, like name@example.com.",
  }),
});

export function NewsletterForm() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      const formData = new FormData();
      formData.append('email', values.email);

      const result = await handleNewsletterSubscribe(formData);

      if (result.success) {
        toast({
          title: "Subscribed!",
          description: "Thank you for joining our community. You'll receive updates soon.",
        });
        form.reset();
      } else {
        toast({
          title: "Uh oh!",
          description: result.error,
          variant: "destructive",
        });
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="flex-grow">
              <FormControl>
                <Input 
                  type="email"
                  placeholder="Enter your email address" 
                  {...field} 
                  className="py-7 text-lg text-center sm:text-left" 
                />
              </FormControl>
              <FormMessage className="text-base text-left" />
            </FormItem>
          )}
        />
        <Button type="submit" size="lg" className="py-7 text-xl" disabled={isPending}>
          {isPending ? (
            <Loader2 className="h-6 w-6 animate-spin" />
          ) : (
            <Mail className="h-6 w-6" />
          )}
          <span className="ml-2">Subscribe</span>
        </Button>
      </form>
    </Form>
  );
}
