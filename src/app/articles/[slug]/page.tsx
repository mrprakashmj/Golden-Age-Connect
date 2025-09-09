"use client";

import { useState } from 'react';
import { notFound, useSearchParams, useParams } from 'next/navigation';
import { articles } from '@/lib/data';
import { AccessibleImage } from '@/components/accessible-image';
import { SummarizeButton } from '@/components/summarize-button';
import { Breadcrumbs } from '@/components/breadcrumbs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Languages } from 'lucide-react';
import { useRouter } from 'next/navigation';

const articleStyles = `
  .article-content h3 {
    font-size: 1.5rem; /* Use rem for scalability */
    line-height: 1.4;
    font-weight: 700;
    margin-top: 2rem;
    margin-bottom: 1rem;
  }
  .article-content p, .article-content li {
    font-size: 1.1rem; /* Use rem for scalability */
    line-height: 1.8;
  }
  .article-content p {
     margin-bottom: 1.5rem;
  }
  .article-content ul {
    list-style-type: disc;
    padding-left: 2.5rem;
    margin-bottom: 1.5rem;
  }
  .article-content li {
    margin-bottom: 0.75rem;
  }
  .article-content strong {
    font-weight: 700;
  }
`;

export default function ArticlePage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const slug = params.slug as string;
  const lang = searchParams.get('lang') || 'en';

  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const handleLangChange = (newLang: string) => {
    router.push(`/articles/${slug}?lang=${newLang}`);
  };
  
  const currentContent = article.translations[lang as keyof typeof article.translations] || article.translations.en;
  const availableLanguages = Object.keys(article.translations);

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Articles', href: '/#articles' },
    { label: currentContent.title },
  ];
  
  const languageMap: { [key: string]: string } = {
    en: "English",
    ta: "Tamil",
    hi: "Hindi",
  };

  return (
    <>
      <style>{articleStyles}</style>
      <div className="container mx-auto max-w-4xl px-4 py-12 md:py-20">
        <header className="mb-8">
          <Breadcrumbs items={breadcrumbItems} />
          <div className="mt-4 flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              {currentContent.title}
            </h1>

            {availableLanguages.length > 1 && (
              <div className="flex items-center gap-2">
                <Languages className="h-6 w-6 text-muted-foreground" />
                <Select value={lang} onValueChange={handleLangChange}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Language" />
                  </SelectTrigger>
                  <SelectContent>
                    {article.translations.en && <SelectItem value="en">English</SelectItem>}
                    {article.translations.ta && <SelectItem value="ta">தமிழ் (Tamil)</SelectItem>}
                    {article.translations.hi && <SelectItem value="hi">हिंदी (Hindi)</SelectItem>}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
          <p className="mt-4 text-xl md:text-2xl text-muted-foreground">
            {currentContent.excerpt}
          </p>
        </header>
        
        <div className="my-10 flex justify-center">
          <SummarizeButton content={currentContent.content} language={languageMap[lang]} />
        </div>

        <article className="mx-auto max-w-none">
          <div className="mb-10 w-full overflow-hidden rounded-xl shadow-lg">
            <AccessibleImage
              src={article.imageUrl}
              alt={currentContent.excerpt}
              width={800}
              height={450}
              className="w-full object-cover"
              priority
              data-ai-hint={article.imageHint}
            />
          </div>
          <div className="article-content" dangerouslySetInnerHTML={{ __html: currentContent.content }} />
        </article>
      </div>
    </>
  );
}
