import Link from 'next/link';
import Image from 'next/image';
import { articles } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { NewsletterForm } from '@/components/newsletter-form';

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white">
        <Image
          src="https://picsum.photos/1920/1080"
          alt="An older couple smiling and using a tablet together, representing joyful connection through technology."
          fill
          className="object-cover -z-10 brightness-50"
          data-ai-hint="happy elderly"
          priority
        />
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-7xl font-bold tracking-tight">
            Welcome to GoldenAgeConnect
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-xl md:text-2xl">
            A simple, friendly, and helpful place for you to explore the digital world with confidence and ease.
          </p>
          <div className="mt-10">
            <Button asChild size="lg" className="text-lg md:text-xl px-8 py-6 bg-white text-primary hover:bg-white/90">
              <Link href="/#articles">Explore Articles</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="articles" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
            Helpful Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => {
              const content = article.translations.en;
              return (
                <Card key={article.slug} className="flex flex-col overflow-hidden rounded-xl border-2 shadow-lg hover:shadow-2xl transition-shadow duration-300">
                  <div className="relative h-56 w-full">
                    <Image
                      src={article.imageUrl}
                      alt={content.excerpt}
                      fill
                      className="object-cover"
                      data-ai-hint={article.imageHint}
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold leading-tight">
                      {content.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription className="text-base">
                      {content.excerpt}
                    </CardDescription>
                  </CardContent>
                  <div className="p-6 pt-0">
                    <Button asChild size="lg" className="w-full text-lg">
                      <Link href={`/articles/${article.slug}`}>
                        Read More <ArrowRight className="ml-2 h-5 w-5" />
                      </Link>
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold">
              Stay Updated with GoldenAgeConnect
            </h2>
            <p className="mt-4 text-xl text-muted-foreground">
              Join our community to receive the latest articles, tips, and news directly in your inbox.
            </p>
            <div className="mt-8">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

    