import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../api/axiosInstance';

export function useCurrentUser() {
  const token = localStorage.getItem('accessToken');

  const currentUserQuery = useQuery({
    queryKey: ['currentUser'],

    queryFn: async () => {
      const { data } = await axiosInstance.get('/api/auth/me');

      return data;
    },

    enabled: !!token,
  });

  return currentUserQuery;
}
