import { notFound } from 'next/navigation';
import { articles } from '@/lib/data';
import { AccessibleImage } from '@/components/accessible-image';
import { SummarizeButton } from '@/components/summarize-button';
import { Breadcrumbs } from '@/components/breadcrumbs';

type ArticlePageProps = {
  params: {
    slug: string;
  };
};

const articleStyles = `
  .article-content h3 {
    font-size: 1.5em; /* Use em for scaling relative to parent */
    line-height: 1.4;
    font-weight: 700;
    margin-top: 2em;
    margin-bottom: 1em;
  }
  .article-content p, .article-content li {
    font-size: 1.1em; /* Use em for scaling relative to parent */
    line-height: 1.8;
  }
  .article-content p {
     margin-bottom: 1.5em;
  }
  .article-content ul {
    list-style-type: disc;
    padding-left: 2.5em;
    margin-bottom: 1.5em;
  }
  .article-content li {
    margin-bottom: 0.75em;
  }
  .article-content strong {
    font-weight: 700;
  }
`;

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Articles', href: '/#articles' },
    { label: article.title },
  ];

  return (
    <>
      <style>{articleStyles}</style>
      <div className="container mx-auto max-w-4xl px-4 py-12 md:py-20">
        <header className="mb-8">
          <Breadcrumbs items={breadcrumbItems} />
          <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">
            {article.title}
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-muted-foreground">
            {article.excerpt}
          </p>
        </header>
        
        <div className="my-10 flex justify-center">
          <SummarizeButton content={article.content} />
        </div>

        <article className="mx-auto max-w-none">
          <div className="mb-10 w-full overflow-hidden rounded-xl shadow-lg">
            <AccessibleImage
              src={article.imageUrl}
              alt={article.excerpt}
              width={800}
              height={450}
              className="w-full object-cover"
              priority
              data-ai-hint={article.imageHint}
            />
          </div>
          <div className="article-content" dangerouslySetInnerHTML={{ __html: article.content }} />
        </article>
      </div>
    </>
  );
}
