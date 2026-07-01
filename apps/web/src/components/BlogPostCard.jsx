
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, Calendar, ChevronRight } from 'lucide-react';

export default function BlogPostCard({ post, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-[hsl(var(--white))] rounded-[16px] shadow-soft border border-[hsl(var(--borders))] overflow-hidden flex flex-col h-full group"
    >
      <Link to={`/blog/${post.slug}`} className="block relative overflow-hidden h-[240px]">
        <img 
          src={post.featuredImage} 
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-[hsl(var(--emerald-green))] text-[hsl(var(--white))] px-3 py-1 rounded-full text-xs font-semibold font-['Poppins']">
          {post.category}
        </div>
      </Link>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-4 text-[13px] text-[hsl(var(--dark-slate))] font-['Inter'] mb-3">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>{post.date || post.publishedDate}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span>{post.readingTime || post.readTime}</span>
          </div>
        </div>
        
        <Link to={`/blog/${post.slug}`} className="block group-hover:text-[hsl(var(--emerald-green))] transition-colors">
          <h3 className="font-['Poppins'] font-bold text-[20px] text-[hsl(var(--deep-navy))] mb-3 line-clamp-2">
            {post.title}
          </h3>
        </Link>
        
        <p className="font-['Inter'] text-[15px] text-[hsl(var(--dark-slate))] line-clamp-3 mb-6 flex-grow">
          {post.excerpt}
        </p>
        
        <Link 
          to={`/blog/${post.slug}`}
          className="inline-flex items-center text-[15px] font-semibold text-[hsl(var(--emerald-green))] hover:text-[hsl(var(--deep-navy))] transition-colors mt-auto"
        >
          Read More <ChevronRight className="w-4 h-4 ml-1" />
        </Link>
      </div>
    </motion.article>
  );
}
