
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Share2, Facebook, Twitter, Linkedin, Link as LinkIcon, Send } from 'lucide-react';
import { toast } from 'sonner';
import BlogAuthorBio from './BlogAuthorBio.jsx';

export default function BlogSidebar({ relatedPosts = [], currentUrl }) {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Successfully subscribed to our newsletter!");
    setEmail('');
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

  return (
    <div className="space-y-8 sticky top-24 print:hidden">
      
      {/* Author Bio */}
      <BlogAuthorBio />

      {/* Share Buttons */}
      <div className="bg-[hsl(var(--white))] rounded-2xl p-6 border border-[hsl(var(--borders))]">
        <h4 className="font-bold font-['Poppins'] text-[hsl(var(--deep-navy))] text-lg mb-4 flex items-center gap-2">
          <Share2 className="w-5 h-5 text-[hsl(var(--emerald-green))]" /> Share this article
        </h4>
        <div className="flex gap-3">
          <button onClick={copyLink} className="flex-1 h-10 rounded-lg bg-[hsl(var(--light-gray))] flex items-center justify-center text-[hsl(var(--deep-navy))] hover:bg-[hsl(var(--emerald-green))] hover:text-[hsl(var(--white))] transition-colors">
            <LinkIcon className="w-4 h-4" />
          </button>
          <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${currentUrl}`} target="_blank" rel="noreferrer" className="flex-1 h-10 rounded-lg bg-[hsl(var(--light-gray))] flex items-center justify-center text-[hsl(var(--deep-navy))] hover:bg-[hsl(var(--emerald-green))] hover:text-[hsl(var(--white))] transition-colors">
            <Linkedin className="w-4 h-4" />
          </a>
          <a href={`https://twitter.com/intent/tweet?url=${currentUrl}`} target="_blank" rel="noreferrer" className="flex-1 h-10 rounded-lg bg-[hsl(var(--light-gray))] flex items-center justify-center text-[hsl(var(--deep-navy))] hover:bg-[hsl(var(--emerald-green))] hover:text-[hsl(var(--white))] transition-colors">
            <Twitter className="w-4 h-4" />
          </a>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`} target="_blank" rel="noreferrer" className="flex-1 h-10 rounded-lg bg-[hsl(var(--light-gray))] flex items-center justify-center text-[hsl(var(--deep-navy))] hover:bg-[hsl(var(--emerald-green))] hover:text-[hsl(var(--white))] transition-colors">
            <Facebook className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Newsletter Signup */}
      <div className="bg-[hsl(var(--light-gray))] rounded-2xl p-6 border border-[hsl(var(--borders))]">
        <h4 className="font-bold font-['Poppins'] text-[hsl(var(--deep-navy))] text-lg mb-2">
          Stay Updated with RSSFMS Insights
        </h4>
        <p className="text-sm text-[hsl(var(--dark-slate))] font-['Inter'] mb-4">
          Get the latest facility management tips delivered directly to your inbox.
        </p>
        <form onSubmit={handleSubscribe} className="space-y-3">
          <input 
            type="email" 
            placeholder="Your email address" 
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-11 px-4 rounded-lg border border-[hsl(var(--borders))] bg-[hsl(var(--white))] text-[hsl(var(--deep-navy))] placeholder:text-[hsl(var(--dark-slate))]/60 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--emerald-green))]"
          />
          <button type="submit" className="w-full h-11 rounded-lg bg-[hsl(var(--deep-navy))] text-[hsl(var(--white))] font-medium flex items-center justify-center gap-2 hover:bg-[hsl(var(--emerald-green))] transition-colors">
            Subscribe <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Related Posts Minimal */}
      {relatedPosts.length > 0 && (
        <div className="bg-[hsl(var(--white))] rounded-2xl p-6 border border-[hsl(var(--borders))]">
          <h4 className="font-bold font-['Poppins'] text-[hsl(var(--deep-navy))] text-lg mb-4">
            Related Reads
          </h4>
          <div className="space-y-4">
            {relatedPosts.map(post => (
              <Link to={`/blog/${post.slug}`} key={post.id} className="group block">
                <h5 className="font-medium text-[hsl(var(--deep-navy))] text-sm mb-1 group-hover:text-[hsl(var(--emerald-green))] transition-colors line-clamp-2">
                  {post.title}
                </h5>
                <span className="text-xs text-[hsl(var(--dark-slate))]">{post.date}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
