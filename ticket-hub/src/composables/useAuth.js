import { ref } from 'vue';
import { getUser, setUser, clearUser } from '../utils/storage';
import { useRouter } from 'vue-router';

const user = ref(getUser());

export function useAuth() {
  const router = useRouter();

  const login = (username) => {
    const newUser = { name: username };
    setUser(newUser);
    user.value = newUser;
    router.push('/dashboard');
  };

  const logout = () => {
    clearUser();
    user.value = null;
    router.push('/auth');
  };

  return { user, login, logout };
}
