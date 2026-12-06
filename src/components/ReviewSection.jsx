import React, { useState } from 'react';
import { MessageSquarePlus, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ReviewSection({ targetType, targetId, targetName }) {
  const { reviews, addReview } = useApp();
  const targetReviews = reviews.filter(
    (r) => r.targetType === targetType && r.targetId === targetId
  );

  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      setError('Please share a brief note about your experience.');
      return;
    }
    setError('');
    addReview({
      targetType,
      targetId,
      rating,
      title: title || `Review for ${targetName}`,
      comment,
    });
    setTitle('');
    setComment('');
    setRating(5);
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <h2 className="font-heading font-semibold text-lg text-navy-900">
            Traveller Reviews & Experiences
          </h2>
          <p className="text-xs text-slate-500">
            {targetReviews.length} review{targetReviews.length === 1 ? '' : 's'} for {targetName}
          </p>
        </div>
      </div>

      {/* Add review form */}
      <form
        onSubmit={handleSubmit}
        className="bg-slate-50 rounded-xl border border-slate-200 p-4 mb-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-sm font-semibold text-navy-900 flex items-center gap-1.5">
            <MessageSquarePlus className="w-4 h-4 text-teal-600" />
            Write a Review
          </span>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                className="p-0.5"
              >
                <Star
                  className={`w-5 h-5 transition-colors ${
                    star <= rating
                      ? 'fill-orange-500 text-orange-500'
                      : 'text-slate-300 hover:text-orange-300'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Headline (e.g., Peaceful morning heritage walk)"
            className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <textarea
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share practical tips, highlights, or safety observations for fellow travellers..."
            className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors"
            >
              Submit Review
            </button>
          </div>
        </div>
      </form>

      {/* Existing reviews */}
      {targetReviews.length === 0 ? (
        <p className="text-sm text-slate-500 text-center py-6">
          No reviews yet. Be the first to share your experience!
        </p>
      ) : (
        <div className="space-y-4">
          {targetReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-4 rounded-xl border border-slate-100 bg-slate-50/60"
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div>
                  <h4 className="text-sm font-semibold text-navy-900">{rev.title}</h4>
                  <p className="text-xs text-slate-500">
                    By {rev.author} • {rev.date}
                  </p>
                </div>
                <div className="flex items-center gap-0.5 bg-orange-50 px-2 py-0.5 rounded-md">
                  <Star className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
                  <span className="text-xs font-semibold text-orange-700">{rev.rating}.0</span>
                </div>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{rev.comment}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
