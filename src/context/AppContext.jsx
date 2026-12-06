import React, { createContext, useContext, useEffect, useState } from 'react';
import { initialPosts } from '../data/posts';
import { initialReviews } from '../data/reviews';

const AppContext = createContext(null);

const STORAGE_KEYS = {
  USER: 'travelmate_demo_user',
  SAVED: 'travelmate_saved_destinations',
  BOOKINGS: 'travelmate_booking_requests',
  POSTS: 'travelmate_community_posts',
  REVIEWS: 'travelmate_reviews',
};

const DEFAULT_DEMO_USER = {
  id: 'user-demo-1',
  name: 'Aarav Sen',
  email: 'aarav.traveller@travelmate.demo',
  role: 'Traveller',
  location: 'Kolkata, West Bengal',
  phone: '+91 98300 00123 (Demo)',
  bio: 'Weekend explorer documenting heritage architecture, coastal trails, and Himalayan tea estates across West Bengal.',
  emergencyContact: 'Ritu Sen — +91 98300 00999 (Demo)',
  languages: ['English', 'Bengali', 'Hindi'],
  isDemo: true,
};

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => loadState(STORAGE_KEYS.USER, DEFAULT_DEMO_USER));
  const [savedDestinationIds, setSavedDestinationIds] = useState(() =>
    loadState(STORAGE_KEYS.SAVED, ['dest-kolkata', 'dest-darjeeling'])
  );
  const [bookingRequests, setBookingRequests] = useState(() =>
    loadState(STORAGE_KEYS.BOOKINGS, [
      {
        id: 'bk-demo-1',
        guideId: 'guide-anirban',
        guideName: 'Anirban Chatterjee',
        travellerName: 'Aarav Sen',
        destination: 'Kolkata Heritage Walk',
        preferredDate: '2026-12-18',
        peopleCount: 2,
        message: 'Interested in the early-morning Dalhousie Square and Kumartuli walk.',
        status: 'Request Sent (Demo)',
        createdAt: '2026-12-05',
      },
    ])
  );
  const [posts, setPosts] = useState(() => loadState(STORAGE_KEYS.POSTS, initialPosts));
  const [reviews, setReviews] = useState(() => loadState(STORAGE_KEYS.REVIEWS, initialReviews));
  const [notifications, setNotifications] = useState([
    {
      id: 'notif-1',
      title: 'Welcome to TravelMate Demo',
      message: 'Explore 12 West Bengal destinations, local guides, and healthcare tools.',
      time: 'Just now',
      read: false,
    },
    {
      id: 'notif-2',
      title: 'Winter Travel Tip',
      message: 'Best visibility window for Darjeeling & Sundarbans river safaris.',
      time: '1h ago',
      read: false,
    },
  ]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch {}
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(savedDestinationIds));
    } catch {}
  }, [savedDestinationIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookingRequests));
    } catch {}
  }, [bookingRequests]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    } catch {}
  }, [posts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
    } catch {}
  }, [reviews]);

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 4000);
  };

  const addNotification = (title, message) => {
    setNotifications((prev) => [
      { id: `notif-${Date.now()}`, title, message, time: 'Just now', read: false },
      ...prev,
    ]);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const login = ({ email, role = 'Traveller', name }) => {
    const loggedInUser = {
      id: `user-${Date.now()}`,
      name: name || email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
      role,
      location: 'Kolkata, West Bengal',
      phone: '+91 98300 00123 (Demo)',
      bio:
        role === 'Local Guide'
          ? 'Local West Bengal guide helping travellers explore safely and authentically.'
          : 'Traveller exploring heritage towns, hills, and coastal destinations in West Bengal.',
      emergencyContact: 'Family Contact — +91 98300 00999 (Demo)',
      languages: ['English', 'Bengali', 'Hindi'],
      isDemo: true,
    };
    setUser(loggedInUser);
    showToast(`Signed in as ${loggedInUser.name} (${role})`);
    addNotification('Signed In', `Welcome back, ${loggedInUser.name}.`);
    return loggedInUser;
  };

  const register = ({ name, email, role, location }) => {
    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email,
      role,
      location: location || 'West Bengal, India',
      phone: '+91 98000 12345 (Demo)',
      bio:
        role === 'Local Guide'
          ? `Registered Local Guide based in ${location || 'West Bengal'}.`
          : `Traveller discovering West Bengal with TravelMate.`,
      emergencyContact: 'Not set yet (Add in Profile)',
      languages: ['English', 'Bengali'],
      isDemo: true,
    };
    setUser(newUser);
    showToast(`Account created for ${name} as ${role}`);
    addNotification('Registration Complete', `Your ${role} profile is ready in Demo Mode.`);
    return newUser;
  };

  const logout = () => {
    setUser(null);
    showToast('You have been signed out', 'info');
  };

  const updateProfile = (updates) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : prev));
    showToast('Profile details updated');
  };

  const toggleSaveDestination = (destinationId, destinationName) => {
    setSavedDestinationIds((prev) => {
      const exists = prev.includes(destinationId);
      const next = exists ? prev.filter((id) => id !== destinationId) : [...prev, destinationId];
      showToast(
        exists
          ? `Removed ${destinationName || 'destination'} from saved places`
          : `Saved ${destinationName || 'destination'} to your trip list`,
        exists ? 'info' : 'success'
      );
      return next;
    });
  };

  const createBookingRequest = (booking) => {
    const newBooking = {
      id: `bk-${Date.now()}`,
      ...booking,
      status: 'Request Submitted (Demo Simulation)',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setBookingRequests((prev) => [newBooking, ...prev]);
    showToast(`Booking request sent to ${booking.guideName}!`);
    addNotification(
      'Guide Booking Request Sent',
      `Simulated request for ${booking.destination} on ${booking.preferredDate}.`
    );
    return newBooking;
  };

  const createPost = ({ title, content, location, destinationId, image, tags }) => {
    const newPost = {
      id: `post-${Date.now()}`,
      author: user ? user.name : 'Guest Traveller',
      authorRole: user ? user.role : 'Traveller',
      location: location || 'West Bengal',
      destinationId: destinationId || 'dest-kolkata',
      title,
      content,
      image: image || '',
      tags: tags && tags.length ? tags : [location || 'WestBengal', 'TravelStory'],
      createdAt: 'Just now',
      likes: 1,
      likedByMe: true,
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
    showToast('Your travel story has been published to the community!');
    return newPost;
  };

  const toggleLikePost = (postId) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const liked = !post.likedByMe;
        return {
          ...post,
          likedByMe: liked,
          likes: liked ? post.likes + 1 : Math.max(0, post.likes - 1),
        };
      })
    );
  };

  const addCommentToPost = (postId, text) => {
    if (!text.trim()) return;
    const comment = {
      id: `c-${Date.now()}`,
      author: user ? user.name : 'Guest Traveller',
      text: text.trim(),
      time: 'Just now',
    };
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, comments: [...post.comments, comment] } : post
      )
    );
    showToast('Comment added');
  };

  const addReview = ({ targetType, targetId, rating, title, comment }) => {
    const newReview = {
      id: `rev-${Date.now()}`,
      targetType,
      targetId,
      author: user ? user.name : 'Verified Demo Traveller',
      rating: Number(rating),
      title: title.trim() || 'Travel Experience',
      comment: comment.trim(),
      date: new Date().toISOString().split('T')[0],
    };
    setReviews((prev) => [newReview, ...prev]);
    showToast('Thank you! Your review has been posted.');
    return newReview;
  };

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        updateProfile,
        savedDestinationIds,
        toggleSaveDestination,
        bookingRequests,
        createBookingRequest,
        posts,
        createPost,
        toggleLikePost,
        addCommentToPost,
        reviews,
        addReview,
        notifications,
        markAllNotificationsRead,
        toast,
        showToast,
        dismissToast: () => setToast(null),
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
