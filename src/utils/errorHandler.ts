import toast from 'react-hot-toast';

export const handleAppError = (
  error: unknown,
  fallbackMessage = 'An unexpected error occurred'
) => {
  if (error instanceof Error) {
    toast.error(error.message);
  } else {
    toast.error(fallbackMessage);
  }
};
