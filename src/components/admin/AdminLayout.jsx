import { Mail, Phone, User, ShieldCheck, LogOut } from 'lucide-react';

import { useLogout } from '../../hooks/useLogout';
import Loading from '../../ui/Loading';
import { useCurrentUser } from '../../hooks/useGetUser';
import Error from '../../ui/Error';

function AdminLayout() {
  const { data, isLoading, isError } = useCurrentUser();
  const logoutMutation = useLogout();

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return <Error />;
  }

  const user = data?.data;

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <section className="mx-auto max-w-4xl">
        {/* Header */}
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Profile</h1>

            <p className="mt-1 text-gray-500">
              Manage your account information
            </p>
          </div>

          <button
            type="button"
            onClick={() => logoutMutation.mutate()}
            disabled={logoutMutation.isPending}
            className="text-lightBlue hover:text-darkBlue rounded-lg p-2 transition disabled:cursor-not-allowed disabled:opacity-60"
            title="Logout"
          >
            <LogOut size={22} />
          </button>
        </header>

        {/* Profile Card */}
        <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          {/* Avatar */}
          <header className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-8 md:px-10">
            <figure className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-blue-600 shadow-md">
              <User size={38} />
            </figure>
          </header>

          {/* Account Information */}
          <section className="p-6 md:p-10">
            <h2 className="mb-6 text-lg font-semibold text-gray-900">
              Account Information
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <article className="rounded-xl border border-gray-200 bg-gray-50 p-5">
                <header className="mb-3 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                    <User size={20} />
                  </span>

                  <p className="text-sm font-medium text-gray-500">Full Name</p>
                </header>

                <p className="text-lg font-semibold text-gray-900">
                  {user?.fullName}
                </p>
              </article>

              {/* Email */}
              <article className="rounded-xl border border-gray-200 bg-gray-50 p-5">
                <header className="mb-3 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                    <Mail size={20} />
                  </span>

                  <p className="text-sm font-medium text-gray-500">Email</p>
                </header>

                <p className="break-all text-lg font-semibold text-gray-900">
                  {user?.email}
                </p>
              </article>

              {/* Phone */}
              <article className="rounded-xl border border-gray-200 bg-gray-50 p-5">
                <header className="mb-3 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                    <Phone size={20} />
                  </span>

                  <p className="text-sm font-medium text-gray-500">
                    Phone Number
                  </p>
                </header>

                <p className="text-lg font-semibold text-gray-900">
                  {user?.phoneNumber || 'Not provided'}
                </p>
              </article>

              {/* UserType */}
              <article className="rounded-xl border border-gray-200 bg-gray-50 p-5">
                <header className="mb-3 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                    <ShieldCheck size={20} />
                  </span>

                  <p className="text-sm font-medium text-gray-500">User Type</p>
                </header>

                <p className="text-lg font-semibold capitalize text-gray-900">
                  {user?.userType}
                </p>
              </article>
            </div>
          </section>
        </article>
      </section>
    </main>
  );
}

export default AdminLayout;
