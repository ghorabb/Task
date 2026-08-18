import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = import.meta.env.VITE_API_URL;

export function useLogin() {
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: async (credentials) => {
      const { data } = await axios.post(
        `${API_BASE_URL}/api/auth/login`,
        credentials,
      );
      return data;
    },

    onSuccess: (data) => {
      const accessToken = data?.data?.accessToken;
      const refreshToken = data?.data?.refreshToken;
      const userType = data?.data?.user?.userType;

      if (!accessToken || !userType) {
        toast.error('Login failed! Invalid response from server.');
        return;
      }

      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      localStorage.setItem('userType', userType);

      toast.success('Logged in successfully!');

      if (userType === 'SUPER_ADMIN') {
        navigate('/admin', { replace: true });
      } else if (userType === 'MARKETER') {
        navigate('/', { replace: true });
      }
    },

    onError: (error) => {
      const errorMessage = error?.response?.data?.message || 'Login failed!';

      toast.error(errorMessage);
    },
  });

  return loginMutation;
}
