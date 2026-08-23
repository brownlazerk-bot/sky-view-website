import React, { useState } from 'react';
import { useResort } from '../context/ResortContext';
import { Review } from '../types';
import { formatDate } from '../utils/formatters';
import { api } from '../services/api';
import {
  Star,
  Quote,
  CheckCircle,
  MessageSquarePlus,
  X,
  AlertCircle
} from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const { reviews, refreshData } = useResort();

  const [showReviewModal, setShowReviewModal] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [authorLocation, setAuthorLocation] = useState('');
  const [rating, setRating] = useState(5);
  const [reviewType, setReviewType] = useState('Apartment Stay');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) {
      setErrorMessage('Please provide your name and review comments.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      await api.createReview({
        guestName: authorName.trim(),
        guestCountry: authorLocation.trim() || 'Rwanda',
        rating,
        roomOrService: reviewType,
        comment: comment.trim(),
        verified: true
      });

      setSubmitSuccess(true);
      await refreshData();
      setTimeout(() => {
        setSubmitSuccess(false);
        setShowReviewModal(false);
        setAuthorName('');
        setAuthorLocation('');
        setComment('');
      }, 1500);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to submit review.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="py-20 bg-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1 text-amber-600 text-xs font-bold uppercase tracking-wider">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>4.9 / 5 Guest Satisfaction</span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900">
              What Our Guests Say
            </h2>
            <p className="text-stone-600 text-sm sm:text-base">
              Real reviews from families who stayed in our apartments, business travelers in our guest rooms, and visitors enjoying our restaurant & pool.
            </p>
          </div>

          <button
            id="open-review-modal-btn"
            onClick={() => setShowReviewModal(true)}
            className="px-5 py-3 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-semibold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer transition-colors shrink-0"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Write a Guest Review</span>
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map(review => (
            <div
              key={review.id}
              id={`review-card-${review.id}`}
              className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Rating Stars & Quote */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-stone-300'
                        }`}
                      />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-stone-200" />
                </div>

                <p className="text-stone-700 text-xs sm:text-sm leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Author info */}
              <div className="pt-4 mt-4 border-t border-stone-100 flex justify-between items-end">
                <div>
                  <h4 className="font-bold text-stone-900 text-xs sm:text-sm">
                    {review.guestName}
                  </h4>
                  <span className="text-[11px] text-stone-500">
                    {review.guestCountry || 'Rwanda'} • {review.roomOrService || 'Resort Stay'}
                  </span>
                </div>

                <div className="text-right">
                  {review.verified && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 font-medium bg-emerald-50 px-2 py-0.5 rounded-md">
                      <CheckCircle className="w-3 h-3" />
                      Verified
                    </span>
                  )}
                  <span className="block text-[10px] text-stone-400 mt-0.5">
                    {formatDate(review.date)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Review Submission Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl border border-stone-200 relative animate-in zoom-in-95">
            <button
              onClick={() => setShowReviewModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-stone-100 text-stone-500"
            >
              <X className="w-5 h-5" />
            </button>

            {submitSuccess ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-serif-luxury text-2xl font-bold text-stone-900">Thank You!</h3>
                <p className="text-xs text-stone-600">Your review has been shared with Sky View Resort.</p>
              </div>
            ) : (
              <div>
                <h3 className="font-serif-luxury text-2xl font-bold text-stone-900 mb-1">
                  Share Your Experience
                </h3>
                <p className="text-xs text-stone-500 mb-5">
                  Help future travelers discover the hospitality of Sky View Resort, Rwanda.
                </p>

                {errorMessage && (
                  <div className="bg-red-50 border-l-4 border-red-500 p-3 text-red-800 text-xs mb-4 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <form onSubmit={handleSubmitReview} className="space-y-4">
                  {/* Rating Selector */}
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1.5">
                      Your Rating
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setRating(star)}
                          className="p-1 cursor-pointer focus:outline-hidden"
                        >
                          <Star
                            className={`w-7 h-7 ${
                              star <= rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-stone-300'
                            }`}
                          />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-stone-700 ml-2">{rating} of 5 Stars</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Diane M."
                        value={authorName}
                        onChange={e => setAuthorName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-amber-700 outline-hidden"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Your Location / Country
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Kigali, Rwanda"
                        value={authorLocation}
                        onChange={e => setAuthorLocation(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-amber-700 outline-hidden"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                      Experience Type
                    </label>
                    <select
                      value={reviewType}
                      onChange={e => setReviewType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-amber-700 outline-hidden bg-white"
                    >
                      <option value="Apartment Stay">Family Apartment Stay</option>
                      <option value="Guest Room Stay">Guest Room Short Stay</option>
                      <option value="Restaurant & Bar">Restaurant & Bar Dining</option>
                      <option value="Pool & Sauna">Swimming Pool & Sauna Visit</option>
                      <option value="Weekend Getaway">Weekend Getaway</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                      Your Comments <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="What did you enjoy most about your stay or dining experience?"
                      value={comment}
                      onChange={e => setComment(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-amber-700 outline-hidden resize-none"
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-semibold text-xs sm:text-sm shadow-md transition-colors"
                  >
                    {isSubmitting ? 'Posting Review...' : 'Submit Review'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
