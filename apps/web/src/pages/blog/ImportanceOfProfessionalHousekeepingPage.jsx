
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, Clock, User } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BlogSidebar from '@/components/BlogSidebar.jsx';
import { blogPosts } from '@/data/blogPosts.js';

export default function ImportanceOfProfessionalHousekeepingPage() {
  const post = blogPosts.find(p => p.slug === 'importance-of-professional-housekeeping');
  const relatedPosts = blogPosts.filter(p => post.relatedSlugs.includes(p.slug));
  const currentUrl = `https://rssfms.com/blog/${post.slug}`;

  return (
    <>
      <Helmet>
        <title>{post.title} | RSSFMS Blog</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>
      
      <Header />

      <main className="pt-[72px] bg-[hsl(var(--white))] pb-20 print-content">
        
        {/* Hero Section */}
        <div className="relative h-[60vh] min-h-[400px] flex items-center justify-center">
          <div className="absolute inset-0 z-0">
            <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ backgroundColor: 'rgba(11, 42, 74, 0.6)' }}></div>
          </div>
          
          <div className="container-custom relative z-10 text-center text-[hsl(var(--white))]">
            <nav className="flex items-center justify-center text-sm font-medium mb-6 text-white/80 no-print" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-[hsl(var(--emerald-green))] transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4 mx-2" />
              <Link to="/blog" className="hover:text-[hsl(var(--emerald-green))] transition-colors">Blog</Link>
              <ChevronRight className="w-4 h-4 mx-2" />
              <span className="text-white max-w-[200px] truncate">{post.title}</span>
            </nav>
            <div className="inline-block bg-[hsl(var(--emerald-green))] text-[hsl(var(--white))] px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              {post.category}
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-['Poppins'] font-bold mb-6 max-w-4xl mx-auto leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center justify-center gap-6 text-white/90 font-['Inter'] text-sm md:text-base">
              <span className="flex items-center gap-2"><User className="w-4 h-4" /> {post.author}</span>
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {post.date}</span>
              <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {post.readingTime}</span>
            </div>
          </div>
        </div>

        {/* Layout */}
        <div className="container-custom mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Main Content */}
            <article className="lg:col-span-8 prose prose-lg max-w-none text-[hsl(var(--dark-slate))] font-['Inter']">
              <p className="text-xl leading-relaxed text-[hsl(var(--deep-navy))] font-medium mb-8">
                {post.excerpt}
              </p>

              {post.sections.map((section, index) => (
                <div key={index} className="mb-10">
                  <h2 className="text-2xl md:text-3xl font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4 mt-8">
                    {section.heading}
                  </h2>
                  <p className="leading-relaxed">
                    {section.content}
                  </p>
                </div>
              ))}
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <BlogSidebar relatedPosts={relatedPosts} currentUrl={currentUrl} />
            </aside>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
