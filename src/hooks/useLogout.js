import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = import.meta.env.VITE_API_URL;

export function useLogout() {
  const navigate = useNavigate();

  const logoutMutation = useMutation({
    mutationFn: async () => {
      const accessToken = localStorage.getItem('accessToken');
      const refreshToken = localStorage.getItem('refreshToken');

      if (!accessToken || !refreshToken) {
        throw new Error('Authentication tokens not found');
      }

      const { data } = await axios.post(
        `${API_BASE_URL}/api/auth/logout`,
        {
          refreshToken,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      return data;
    },

    onSuccess: () => {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('userType');

      toast.success('Logged out successfully.');

      navigate('/login', { replace: true });
    },

    onError: (error) => {
      const errorMessage = error?.response?.data?.message || 'Logout failed.';

      toast.error(errorMessage);
    },
  });

  return logoutMutation;
}
