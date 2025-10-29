import toast from 'react-hot-toast';

export const notify = {
  success: (message) => toast.success(message, {
    duration: 4000,
    style: {
      background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
      color: '#fff',
      fontWeight: '600',
      transform: 'scale(1.02)',
    },
  }),
  
  error: (message) => toast.error(message, {
    duration: 5000,
    style: {
      background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
      color: '#fff',
      fontWeight: '600',
      transform: 'scale(1.02)',
    },
  }),
  
  loading: (message) => toast.loading(message, {
    style: {
      background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
      color: '#fff',
      fontWeight: '600',
    },
  }),
  
  info: (message) => toast(message, {
    icon: '💡',
    duration: 4000,
    style: {
      background: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
      color: '#fff',
      fontWeight: '600',
    },
  }),
  
  warning: (message) => toast(message, {
    icon: '⚠️',
    duration: 4500,
    style: {
      background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
      color: '#fff',
      fontWeight: '600',
    },
  }),
};

// Custom toast with action button
export const notifyWithAction = (message, actionText, actionFn) => {
  return toast((t) => (
    <div className="flex items-center justify-between w-full">
      <span className="mr-4">{message}</span>
      <div className="flex space-x-2">
        <button
          onClick={() => {
            actionFn();
            toast.dismiss(t.id);
          }}
          className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors"
        >
          {actionText}
        </button>
        <button
          onClick={() => toast.dismiss(t.id)}
          className="bg-white/10 hover:bg-white/20 text-white px-2 py-1 rounded-lg text-sm transition-colors"
        >
          ✕
        </button>
      </div>
    </div>
  ), {
    duration: 6000,
    style: {
      background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
      color: '#fff',
      fontWeight: '600',
      minWidth: '350px',
    },
  });
};