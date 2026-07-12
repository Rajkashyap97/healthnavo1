import Head from "next/head";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import blogs, { getBlogBySlug } from "../../data/blogs";

export async function getStaticPaths() {
  return {
    paths: blogs.map((b) => ({ params: { slug: b.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const blog = getBlogBySlug(params.slug);
  if (!blog) return { notFound: true };
  return { props: { blog } };
}

export default function BlogPage({ blog }) {
  const related = blogs.filter((b) => b.slug !== blog.slug).slice(0, 3);

  return (
    <>
      <Head>
        <title>{blog.title} | HealthNavo Blog</title>
        <meta name="description" content={blog.excerpt} />
        <meta property="og:title" content={blog.title} />
        <meta property="og:description" content={blog.excerpt} />
      </Head>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
        <Link href="/blogs" className="text-sm font-semibold text-teal-500 hover:text-teal-700">
          ← All Articles
        </Link>
        <span className="mt-4 block text-xs font-semibold uppercase tracking-wide text-teal-500">
          {blog.category}
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-teal-900">{blog.title}</h1>
        <p className="mt-2 text-sm text-teal-900/60">
          {blog.author} ·{" "}
          {new Date(blog.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
        </p>
        <div className="mt-3 h-2 w-16 rounded-full" style={{ backgroundColor: blog.color }} />

        <div className="prose prose-teal mt-6 space-y-4">
          {blog.content.map((para, i) => (
            <p key={i} className="text-sm leading-relaxed text-teal-900/80">
              {para}
            </p>
          ))}
        </div>

        <div className="mt-10 rounded-card bg-teal-50/60 p-5 text-sm text-teal-900/70">
          This article is for general information and isn&apos;t a substitute for professional
          medical advice. Consult a doctor on HealthNavo for guidance specific to you.
        </div>

        <div className="mt-12">
          <h2 className="font-display text-lg font-semibold text-teal-900">Related Articles</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((b) => (
              <Link
                key={b.slug}
                href={`/blogs/${b.slug}`}
                className="rounded-card border border-teal-100 p-4 text-sm font-medium text-teal-900 hover:bg-teal-50"
              >
                {b.title}
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
