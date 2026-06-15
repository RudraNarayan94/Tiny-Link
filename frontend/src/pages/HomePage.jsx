import UrlForm from "../components/UrlForm";

const HomePage = () => {
  return (
    <div className="
      max-w-3xl
      mx-auto
      px-6
      py-20
    ">
      <div className="text-center mb-12">
        <h1 className="
          text-5xl
          font-bold
          leading-tight
        ">
          Shorten your URLs
          instantly.
        </h1>

        <p className="
          text-slate-400
          mt-4
          text-lg
        ">
          Fast. Reliable. Production-inspired.
        </p>
      </div>

      <UrlForm />
    </div>
  );
};

export default HomePage;