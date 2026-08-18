import { useRouteError } from 'react-router-dom';

function Error() {
  const error = useRouteError();
  return (
    <section className="flex h-screen items-center justify-center bg-lightblack text-lightorange">
      <h1>Something went wrong 😢</h1>
      <p>{error.data || error.message}</p>
    </section>
  );
}

export default Error;
