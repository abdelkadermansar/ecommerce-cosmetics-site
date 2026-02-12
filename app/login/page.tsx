export default function Login() {

  return (

    <main className="min-h-screen flex items-center justify-center bg-[url('/leaves.jpg')] bg-cover">

      <div className="backdrop-blur-xl bg-white/30 p-10 rounded-xl w-full max-w-md shadow-2xl">

        <h2 className="text-4xl font-serif text-center mb-8">
          Welcome Back
        </h2>

        <input placeholder="Email"
          className="w-full p-3 mb-4 bg-white/70"/>

        <input type="password"
          placeholder="Password"
          className="w-full p-3 mb-6 bg-white/70"/>

        <button className="w-full bg-green-900 text-white py-3">
          Sign In
        </button>

      </div>

    </main>
  );
}
