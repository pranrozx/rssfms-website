
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import Breadcrumb from '@/components/Breadcrumb.jsx';
import BlogPostCard from '@/components/BlogPostCard.jsx';
import { blogPosts } from '@/data/blogPosts.js';

export default function TechnologyModernFacilityManagementBlogPage() {
  const post = blogPosts.find(p => p.slug === 'technology-modern-facility-management');
  const relatedPosts = blogPosts.filter(p => post.relatedSlugs.includes(p.slug));

  return (
    <>
      <Helmet>
        <title>{post.title} | RSSFMS Blog</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>
      
      <Header />
      
      <main className="pt-[72px] bg-[hsl(var(--light-gray))] min-h-screen">
        <div className="relative w-full h-[400px]">
          <div className="absolute inset-0 bg-[#0B2A4A]/60 z-10" />
          <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 z-20 flex items-center justify-center container-custom">
            <h1 className="text-white font-['Poppins'] font-bold text-[32px] md:text-[44px] text-center max-w-4xl text-balance">
              {post.title}
            </h1>
          </div>
        </div>

        <div className="container-custom py-6">
          <Breadcrumb />
        </div>

        <article className="max-w-[800px] mx-auto bg-white p-8 md:p-12 rounded-[24px] shadow-soft border border-[hsl(var(--borders))] mb-20">
          <div className="flex flex-wrap items-center gap-6 text-[14px] text-[hsl(var(--dark-slate))] font-['Inter'] mb-10 pb-6 border-b border-[hsl(var(--borders))]">
            <span className="font-semibold text-[hsl(var(--deep-navy))]">By {post.author}</span>
            <span>{post.publishedDate}</span>
            <span>{post.readTime}</span>
          </div>

          <div 
            className="prose max-w-none font-['Inter'] text-[16px] leading-[1.8] text-[hsl(var(--dark-slate))] space-y-[24px] 
              prose-h2:font-['Poppins'] prose-h2:font-bold prose-h2:text-[24px] prose-h2:text-[hsl(var(--deep-navy))] prose-h2:mt-10 prose-h2:mb-4
              prose-blockquote:border-l-4 prose-blockquote:border-[hsl(var(--emerald-green))] prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-[18px] prose-blockquote:text-[hsl(var(--deep-navy))] prose-blockquote:bg-[hsl(var(--emerald-green))]/5 prose-blockquote:py-4 prose-blockquote:pr-4 prose-blockquote:rounded-r-lg"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>

        {relatedPosts.length > 0 && (
          <section className="container-custom max-w-[1000px] mx-auto mb-20">
            <h3 className="font-['Poppins'] font-bold text-[28px] text-[hsl(var(--deep-navy))] mb-8">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost, index) => (
                <BlogPostCard key={relatedPost.id} post={relatedPost} index={index} />
              ))}
            </div>
          </section>
        )}

        <section className="bg-[hsl(var(--deep-navy))] py-20 text-center">
          <div className="container-custom max-w-3xl">
            <h2 className="font-['Poppins'] font-bold text-[36px] text-white mb-8">Ready to Elevate Your Facility?</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact" className="inline-flex items-center justify-center bg-[hsl(var(--emerald-green))] text-white font-semibold rounded-[8px] transition-all duration-300 hover:brightness-110 px-8 h-[48px]">
                Request Free Quote
              </Link>
              <Link to="/contact" className="inline-flex items-center justify-center bg-transparent border-2 border-white text-white font-semibold rounded-[8px] transition-all duration-300 hover:bg-white/10 px-8 h-[48px]">
                Contact Our Team
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
