import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock, Calendar, User, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { posts } from "@/lib/clinic-data";

import { PageSkeleton } from "@/components/layout/PageSkeleton";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  pendingComponent: PageSkeleton,
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData.post.title} — ZenithCare Prime Blog` },
      { name: "description", content: loaderData.post.excerpt },
    ],
  }),
  component: BlogDetailPage,
});

function BlogDetailPage() {
  const { post } = Route.useLoaderData();

  // Simple markdown-like renderer for headings, bold, lists, and paragraphs
  const renderContent = (content: string) => {
    const lines = content.split("\n");
    const elements: React.ReactNode[] = [];
    let listItems: string[] = [];

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={`list-${elements.length}`} className="space-y-2 pl-1">
            {listItems.map((item, i) => (
              <li key={i} className="flex gap-2 text-foreground/80 leading-relaxed">
                <span className="text-primary mt-1.5 shrink-0">•</span>
                <span dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground font-semibold">$1</strong>') }} />
              </li>
            ))}
          </ul>
        );
        listItems = [];
      }
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (line.startsWith("### ")) {
        flushList();
        elements.push(
          <h3 key={i} className="font-display text-xl mt-8 mb-3">{line.slice(4)}</h3>
        );
      } else if (line.startsWith("## ")) {
        flushList();
        elements.push(
          <h2 key={i} className="font-display text-2xl mt-10 mb-4">{line.slice(3)}</h2>
        );
      } else if (line.startsWith("- ")) {
        listItems.push(line.slice(2));
      } else if (/^\d+\.\s/.test(line)) {
        const text = line.replace(/^\d+\.\s/, "");
        listItems.push(text);
      } else if (line.trim() === "") {
        flushList();
      } else {
        flushList();
        elements.push(
          <p key={i} className="text-foreground/80 leading-relaxed" dangerouslySetInnerHTML={{
            __html: line
              .replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground font-semibold">$1</strong>')
              .replace(/\*(.*?)\*/g, '<em>$1</em>')
          }} />
        );
      }
    }
    flushList();
    return elements;
  };

  const related = posts.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 2);
  const otherPosts = related.length > 0 ? related : posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mesh-hero absolute inset-0 -z-10 opacity-70" />
        <div className="mx-auto max-w-4xl px-6 py-16 lg:py-20">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to articles
          </Link>
          <Badge variant="secondary" className="rounded-full bg-mint text-primary border-0">{post.category}</Badge>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl leading-tight">{post.title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> {post.author}</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {post.date}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {post.readTime} read</span>
          </div>
        </div>
      </section>

      {/* Featured image */}
      <div className="mx-auto max-w-4xl px-6 -mt-2">
        <div className="rounded-3xl overflow-hidden soft-shadow">
          <img src={post.image} alt={post.title} className="w-full aspect-[16/9] object-cover" loading="eager" />
        </div>
      </div>

      {/* Content */}
      <article className="mx-auto max-w-3xl px-6 py-12 lg:py-16 space-y-4">
        {renderContent(post.content)}
      </article>

      {/* Related articles */}
      {otherPosts.length > 0 && (
        <section className="py-16 bg-gradient-to-b from-background to-mint/30">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="font-display text-3xl mb-8">Related articles</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {otherPosts.map((p) => (
                <Link
                  key={p.slug}
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group rounded-3xl bg-card border overflow-hidden soft-shadow hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <Badge variant="secondary" className="rounded-full bg-mint text-primary border-0">{p.category}</Badge>
                    <h3 className="mt-3 font-display text-xl leading-snug group-hover:text-primary transition-colors">{p.title}</h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                      Read article <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-3xl bg-primary text-primary-foreground p-8 sm:p-12 text-center soft-shadow">
            <h2 className="font-display text-3xl">Have questions?</h2>
            <p className="mt-3 text-primary-foreground/80 max-w-md mx-auto">
              Our specialists are ready to help. Book a consultation today.
            </p>
            <Button asChild variant="secondary" className="rounded-full mt-6 bg-white text-primary hover:bg-white/90">
              <Link to="/booking">Book Appointment</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
