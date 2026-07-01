import { useMutation } from '@tanstack/react-query';
import * as userApi from './api';
import { useAuthStore } from './store';

export function useSignIn() {
  const signIn = useAuthStore((state) => state.signIn);

  return useMutation({
    mutationFn: ({ name, password }) => userApi.findUserByCredentials(name, password),
    onSuccess: (user) => {
      if (user) {
        signIn(user);
      }
    },
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: userApi.registerUser,
  });
}
