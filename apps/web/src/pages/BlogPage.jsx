
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import FloatingWhatsApp from '@/components/FloatingWhatsApp.jsx';
import Breadcrumb from '@/components/Breadcrumb.jsx';
import BlogPostCard from '@/components/BlogPostCard.jsx';
import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal.js';
import { generateMetaTags } from '@/utils/seo.js';
import { blogPostingSchema } from '@/utils/schemas.js';
import { blogPosts } from '@/data/blogPosts.js';

function BlogPage() {
  const [headerRef, headerVisible] = useScrollReveal({ threshold: 0.1 });

  const metaTags = generateMetaTags({
    title: 'Facility Management Blog | RSSFMS',
    description: 'Expert tips and insights on facility management, housekeeping, and security services.',
    keywords: 'Facility Management Blog, Housekeeping Tips, Security Services Blog',
    url: 'https://rssfms.com/blog'
  });

  return (
    <>
      <Helmet>
        <title>{metaTags.title}</title>
        <meta name="description" content={metaTags.description} />
        {metaTags.keywords && <meta name="keywords" content={metaTags.keywords} />}
        
        {blogPosts.map((post, i) => (
          <script key={i} type="application/ld+json">
            {JSON.stringify(blogPostingSchema(post.title, post.author, post.publishedDate, post.featuredImage, post.excerpt))}
          </script>
        ))}
      </Helmet>

      <Header />
      <div className="pt-20">
        <Breadcrumb />
      </div>
      <FloatingWhatsApp />

      <section className="py-20 bg-[hsl(var(--light-gray))]">
        <div className="container-custom">
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 20 }}
            animate={headerVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="mb-6 text-[hsl(var(--deep-navy))]">Facility Management Insights</h1>
            <p className="text-xl text-[hsl(var(--dark-slate))] leading-relaxed text-balance">
              Deep dive into industry trends, actionable tips, and expert perspectives on maintaining immaculate commercial spaces. Need professional help? <Link to="/contact" className="text-[hsl(var(--emerald-green))] font-medium hover:underline">Contact our team</Link>.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-spacing bg-[hsl(var(--white))] pb-24">
        <div className="container-custom">
          <h2 className="sr-only">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <BlogPostCard key={post.id} post={post} index={index} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default BlogPage;
