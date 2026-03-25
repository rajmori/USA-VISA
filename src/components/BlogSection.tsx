import React from 'react';
import { BLOG_POSTS } from '../constants';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export function BlogSection() {
  return (
    <section className="section-padding bg-white">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="space-y-4 max-w-2xl">
          <h2 className="heading-lg">Latest from Our Blog</h2>
          <p className="text-slate-600">
            Expert insights, student guides, and the latest updates on international education to help you make informed decisions.
          </p>
        </div>
        <Link to="/blog" className="btn-secondary flex items-center gap-2">
          View All Posts <ArrowRight size={18} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {BLOG_POSTS.slice(0, 3).map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all group"
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                <span className="text-brand-blue">{post.category}</span>
                <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
              </div>
              <h3 className="text-lg font-bold text-brand-navy group-hover:text-brand-blue transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p className="text-slate-600 text-sm line-clamp-2">
                {post.excerpt}
              </p>
              <Link 
                to={`/blog/${post.id}`} 
                className="inline-flex items-center gap-2 text-brand-blue font-bold text-xs hover:gap-3 transition-all"
              >
                Read More <ArrowRight size={14} />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
