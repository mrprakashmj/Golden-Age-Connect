"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { handleHelpRequest } from "@/app/actions";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Please enter your name.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address, like name@example.com.",
  }),
  message: z.string().min(10, {
    message: "Please tell us a little more in your message.",
  }),
});

export default function HelpPage() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      const formData = new FormData();
      formData.append('name', values.name);
      formData.append('email', values.email);
      formData.append('message', values.message);

      const result = await handleHelpRequest(formData);

      if (result.success) {
        toast({
          title: "Message Sent!",
          description: "Thank you for contacting us. We will get back to you soon.",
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

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Help' },
  ];

  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 md:py-20">
      <div className="mb-8">
        <Breadcrumbs items={breadcrumbItems} />
      </div>
      <div className="text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Need Help?
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-muted-foreground">
          We're here for you. Send us a message below, or call us at 82209 96259.
        </p>
      </div>

      <div className="mt-12">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xl">Your Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your full name" {...field} className="py-6 text-lg" />
                  </FormControl>
                  <FormMessage className="text-base" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xl">Your Email</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your email address" {...field} className="py-6 text-lg" />
                  </FormControl>
                   <FormDescription className="text-base">
                    We'll use this to reply to you.
                  </FormDescription>
                  <FormMessage className="text-base" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xl">Your Message</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="How can we help you today?"
                      className="min-h-[150px] text-lg"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-base" />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" className="w-full py-7 text-xl gap-2" disabled={isPending}>
              {isPending && <Loader2 className="h-6 w-6 animate-spin" />}
              Send Message
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
