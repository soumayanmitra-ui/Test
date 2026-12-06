import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Camera,
  Heart,
  MapPin,
  MessageCircle,
  PlusCircle,
  Send,
  Upload,
  X,
} from 'lucide-react';
import AppLayout from '../components/AppLayout';
import SmartImage from '../components/SmartImage';
import { useApp } from '../context/AppContext';
import { destinations } from '../data/destinations';

export default function Community() {
  const { posts, createPost, toggleLikePost, addCommentToPost } = useApp();

  const [locationFilter, setLocationFilter] = useState('All');
  const [composerOpen, setComposerOpen] = useState(false);

  // Composer form
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('Kolkata');
  const [content, setContent] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [commentDrafts, setCommentDrafts] = useState({});
  const [openComments, setOpenComments] = useState({ 'post-1': true, 'post-2': true });

  const locations = useMemo(
    () => ['All', ...Array.from(new Set(posts.map((p) => p.location)))],
    [posts]
  );

  const visiblePosts = useMemo(() => {
    if (locationFilter === 'All') return posts;
    return posts.filter((p) => p.location === locationFilter);
  }, [posts, locationFilter]);

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const matchedDest = destinations.find(
      (d) => d.location.toLowerCase() === location.toLowerCase()
    );
    const parsedTags = tagsInput
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    createPost({
      title: title.trim(),
      content: content.trim(),
      location,
      destinationId: matchedDest?.id || 'dest-kolkata',
      image: imagePreview,
      tags: parsedTags,
    });

    setTitle('');
    setContent('');
    setImagePreview('');
    setTagsInput('');
    setComposerOpen(false);
  };

  const handleAddComment = (e, postId) => {
    e.preventDefault();
    const draft = commentDrafts[postId] || '';
    if (!draft.trim()) return;
    addCommentToPost(postId, draft);
    setCommentDrafts((prev) => ({ ...prev, [postId]: '' }));
    setOpenComments((prev) => ({ ...prev, [postId]: true }));
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-teal-600">
              Module 2 • Travel Community
            </span>
            <h1 className="font-heading font-bold text-2xl sm:text-3xl text-navy-900 mt-1">
              Traveller Stories & Local Insights
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Share photographs, destination tips, and on-ground advice across Kolkata, Darjeeling, Digha, and Sundarbans.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setComposerOpen((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors"
          >
            {composerOpen ? <X className="w-4 h-4" /> : <PlusCircle className="w-4 h-4" />}
            <span>{composerOpen ? 'Close Composer' : 'Share Experience'}</span>
          </button>
        </div>

        {/* Create Post Panel */}
        {composerOpen && (
          <form
            onSubmit={handleCreatePost}
            className="bg-white rounded-2xl border border-teal-200 p-6 shadow-sm space-y-4"
          >
            <h2 className="font-heading font-semibold text-lg text-navy-900">
              Publish a Travel Experience
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1">
                  Story Headline
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Sunset ferry across the Hooghly River"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1">
                  Destination Location
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="Kolkata">Kolkata</option>
                  <option value="Darjeeling">Darjeeling</option>
                  <option value="Digha">Digha</option>
                  <option value="Sundarbans">Sundarbans</option>
                  <option value="Hooghly">Hooghly</option>
                  <option value="Shantiniketan">Shantiniketan</option>
                  <option value="Bishnupur">Bishnupur</option>
                  <option value="Sandakphu">Sandakphu</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Your Experience & Practical Tips
              </label>
              <textarea
                rows={3}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write about what you discovered, best timing, local guides, or safety tips..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4 items-center">
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1">
                  Upload Photo (Optional)
                </label>
                <label className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-dashed border-slate-300 hover:border-teal-500 cursor-pointer text-xs text-slate-600">
                  <Upload className="w-4 h-4 text-teal-600" />
                  <span>Choose image from device</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="Heritage, Sunrise, LocalFood"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            {imagePreview && (
              <div className="relative w-48 h-28 rounded-xl overflow-hidden border border-slate-200">
                <img src={imagePreview} alt="Upload preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setImagePreview('')}
                  className="absolute top-1.5 right-1.5 p-1 rounded-full bg-navy-900/80 text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Publish Post</span>
              </button>
            </div>
          </form>
        )}

        {/* Location Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {locations.map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => setLocationFilter(loc)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                locationFilter === loc
                  ? 'bg-navy-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {loc}
            </button>
          ))}
        </div>

        {/* Feed */}
        <div className="grid md:grid-cols-2 gap-6">
          {visiblePosts.map((post) => {
            const commentsVisible = Boolean(openComments[post.id]);
            return (
              <article
                key={post.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col"
              >
                <div className="p-5 pb-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-navy-900 text-white font-heading font-semibold text-xs flex items-center justify-center">
                      {post.author
                        .split(' ')
                        .map((p) => p[0])
                        .slice(0, 2)
                        .join('')}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-heading font-semibold text-sm text-navy-900">
                          {post.author}
                        </h3>
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-semibold text-slate-600">
                          {post.authorRole}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-teal-600" />
                        <span>
                          {post.location} • {post.createdAt}
                        </span>
                      </p>
                    </div>
                  </div>
                  {post.destinationId && (
                    <Link
                      to={`/destinations/${post.destinationId}`}
                      className="text-xs font-semibold text-teal-600 hover:underline shrink-0"
                    >
                      View Place →
                    </Link>
                  )}
                </div>

                {post.image && (
                  <div className="h-52 bg-slate-100 overflow-hidden">
                    <SmartImage
                      src={post.image}
                      alt={post.title}
                      fallbackTitle={post.title}
                      fallbackSubtitle={post.location}
                      variant="post"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-5 flex-1 flex flex-col">
                  <h4 className="font-heading font-semibold text-base text-navy-900 mb-2">
                    {post.title}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed mb-3 flex-1">
                    {post.content}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-lg bg-teal-50 text-teal-800 text-[11px] font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Like & Comment Bar */}
                  <div className="pt-3 border-t border-slate-100 flex items-center gap-5 text-xs">
                    <button
                      type="button"
                      onClick={() => toggleLikePost(post.id)}
                      className={`inline-flex items-center gap-1.5 font-semibold transition-colors ${
                        post.likedByMe
                          ? 'text-orange-600'
                          : 'text-slate-600 hover:text-orange-600'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${post.likedByMe ? 'fill-orange-500' : ''}`}
                      />
                      <span>{post.likes} Likes</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setOpenComments((prev) => ({ ...prev, [post.id]: !prev[post.id] }))
                      }
                      className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-navy-900"
                    >
                      <MessageCircle className="w-4 h-4 text-teal-600" />
                      <span>{post.comments.length} Comments</span>
                    </button>
                  </div>

                  {/* Comments Section */}
                  {commentsVisible && (
                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-3">
                      {post.comments.map((c) => (
                        <div key={c.id} className="bg-slate-50 rounded-xl p-3 text-xs">
                          <div className="flex items-center justify-between mb-0.5">
                            <span className="font-semibold text-navy-900">{c.author}</span>
                            <span className="text-[10px] text-slate-400">{c.time}</span>
                          </div>
                          <p className="text-slate-700">{c.text}</p>
                        </div>
                      ))}

                      <form
                        onSubmit={(e) => handleAddComment(e, post.id)}
                        className="flex gap-2"
                      >
                        <input
                          type="text"
                          value={commentDrafts[post.id] || ''}
                          onChange={(e) =>
                            setCommentDrafts((prev) => ({
                              ...prev,
                              [post.id]: e.target.value,
                            }))
                          }
                          placeholder="Write a helpful comment..."
                          className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                        <button
                          type="submit"
                          aria-label="Send comment"
                          className="px-3 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
