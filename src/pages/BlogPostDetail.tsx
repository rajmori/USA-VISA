import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import { Calendar, User, ArrowLeft, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';

export function BlogPostDetail() {
  const { id } = useParams();
  const post = BLOG_POSTS.find(p => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-brand-navy">Post Not Found</h1>
          <p className="text-slate-600">The blog post you are looking for does not exist.</p>
          <Link to="/blog" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft size={18} /> Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
          <div className="max-w-4xl mx-auto space-y-6">
            <Link to="/blog" className="inline-flex items-center gap-2 text-brand-blue font-bold text-sm hover:gap-3 transition-all">
              <ArrowLeft size={18} /> Back to Blog
            </Link>
            <div className="space-y-4">
              <span className="px-3 py-1 bg-brand-blue text-white text-xs font-bold rounded-full uppercase tracking-wider">
                {post.category}
              </span>
              <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                {post.title}
              </h1>
              <div className="flex items-center gap-6 text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <Calendar size={16} /> {post.date}
                </div>
                <div className="flex items-center gap-2">
                  <User size={16} /> {post.author}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12">
            <div className="prose prose-slate prose-lg max-w-none">
              <p className="text-xl text-slate-600 leading-relaxed mb-8 font-medium italic">
                {post.excerpt}
              </p>
              <div className="text-slate-700 leading-relaxed space-y-6">
                <p>
                  Pursuing an international education is a life-changing decision that requires careful planning and expert guidance. In this comprehensive guide, we explore the key factors that make these institutions stand out and how you can prepare a winning application.
                </p>
                <h2 className="text-2xl font-bold text-brand-navy pt-4">Why This Matters for Your Career</h2>
                <p>
                  The global job market is becoming increasingly competitive. Having a degree from a top-tier international university not only provides you with world-class education but also exposes you to diverse cultures and professional networks that are invaluable in today's interconnected world.
                </p>
                <p>
                  Our team at GlobalPath has helped thousands of students navigate these complexities. From choosing the right course to securing your visa, we are with you every step of the way.
                </p>
                <blockquote className="border-l-4 border-brand-blue pl-6 py-2 italic text-slate-600 bg-slate-50 rounded-r-xl">
                  "Education is the most powerful weapon which you can use to change the world." — Nelson Mandela
                </blockquote>
                <p>
                  Stay tuned for more updates and detailed guides on specific universities and visa processes. If you have any questions, feel free to reach out to our expert counselors for a free consultation.
                </p>
              </div>
            </div>

            {/* Sidebar / Share */}
            <aside className="lg:w-64 space-y-8">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
                <h4 className="font-bold text-brand-navy flex items-center gap-2">
                  <Share2 size={18} /> Share this Post
                </h4>
                <div className="flex gap-4">
                  <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-600 hover:bg-brand-blue hover:text-white transition-all shadow-sm">
                    <Facebook size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-600 hover:bg-brand-blue hover:text-white transition-all shadow-sm">
                    <Twitter size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-600 hover:bg-brand-blue hover:text-white transition-all shadow-sm">
                    <Linkedin size={18} />
                  </button>
                </div>
              </div>

              <div className="p-6 bg-brand-navy rounded-2xl text-white space-y-4">
                <h4 className="font-bold">Need Expert Advice?</h4>
                <p className="text-sm text-slate-400">Our counselors are ready to help you with your application.</p>
                <Link to="/contact" className="btn-primary w-full text-center py-3">
                  Book Free Consultation
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
