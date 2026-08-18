import { useForm } from 'react-hook-form';

import Loading from '../../ui/Loading';
import { useLogin } from '../../hooks/useLogin';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from './LoginSchema';
export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });
  const loginMutation = useLogin();

  const onSubmit = (data) => {
    loginMutation.mutate(data);
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg md:max-w-lg md:p-8 lg:max-w-xl">
        <h2 className="text-lightBlue mb-2 text-center text-2xl font-bold">
          Sign in to your account
        </h2>
        <p className="mb-6 text-center text-gray-700">
          Welcome back! Please enter your details.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className={`space-y-6 ${loginMutation.isPending ? 'pointer-events-none select-none blur-sm' : ''}`}
        >
          {/* Email */}
          <div className="">
            <label className="mb-1 block font-bold text-gray-700">Email</label>
            <input
              type="email"
              {...register('email')}
              className="focus:border-lightBlue focus:ring-darkBlue w-full rounded-lg border border-gray-700 bg-transparent px-4 py-2 text-black focus:outline-none focus:ring-1"
              placeholder="Enter your Email"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="mb-1 block font-bold text-gray-700">
              Password
            </label>
            <input
              type="password"
              {...register('password')}
              className="focus:border-lightBlue focus:ring-darkBlue w-full rounded-lg border border-gray-700 bg-transparent px-4 py-2 text-black focus:outline-none focus:ring-1"
              placeholder="Enter your Password"
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-lightBlue hover:bg-darkBlue mt-4 flex w-full items-center justify-center rounded-lg py-2 text-white"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending ? <Loading /> : 'Log in'}
          </button>
        </form>
      </div>
    </div>
  );
}
