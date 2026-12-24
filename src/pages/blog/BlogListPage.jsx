import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import SEOHead from '../../components/seo/SEOHead';
import { BreadcrumbSchema } from '../../components/seo/StructuredData';
import Breadcrumb from '../../components/ui/Breadcrumb';
import { BLOG_POSTS } from '../../data/siteData';

export default function BlogListPage() {
  return (
    <>
      <SEOHead
        title="Blog | Loan Recovery & Debt Collection Insights | Acenna Technology Solutions"
        description="Expert insights on loan recovery, debt collection, skip tracing, field recovery and collection management for banks and NBFCs in India."
        canonical="/blog"
      />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Blog' }]} />

      <section className="bg-white py-16 lg:py-20">
        <div className="section-container">
          <Breadcrumb items={[{ label: 'Blog' }]} />

          <div className="max-w-4xl mb-12">
            <p className="text-[#386CFE] text-sm font-semibold uppercase tracking-wider mb-3">Blog</p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Insights on Loan Recovery & Collection</h1>
            <p className="text-gray-600 text-lg leading-relaxed">Expert articles on loan recovery, debt collection, skip tracing, field recovery and collection management for banks and NBFCs in India.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <article key={post.slug} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all group">
                <div className="flex items-center gap-2 text-gray-500 text-xs mb-3">
                  <Calendar className="w-3.5 h-3.5" />
                  <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</time>
                </div>
                <h2 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-[#386CFE] transition-colors">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                <Link to={`/blog/${post.slug}`} className="inline-flex items-center gap-1.5 text-[#386CFE] text-sm font-medium hover:gap-2.5 transition-all">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </article>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 bg-gradient-to-br from-[#0b1f54] via-[#102B78] to-[#1748b8] rounded-3xl p-10 md:p-14 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Need professional recovery services?</h2>
            <p className="text-white/80 max-w-xl mx-auto mb-6">Acenna provides structured loan recovery operations for banks and NBFCs across India.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-[#386CFE] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2558e8] transition-colors shadow-lg shadow-[#0b1f54]/25 border border-white/15">
              Contact Us <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
