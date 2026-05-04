export default function Login() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

                <h2 className="text-3xl font-bold text-center text-gray-800">
                    Login
                </h2>
                <p className="text-center text-gray-500 mt-2">
                    Welcome back! Please sign in
                </p>


                <form className="mt-8 space-y-5">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>


                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>


                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2">
                            <input type="checkbox" className="rounded border-gray-300" />
                            Remember me
                        </label>

                        <a href="#" className="text-blue-600 hover:underline">
                            Forgot password?
                        </a>
                    </div>


                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        Sign In
                    </button>
                </form>


                <p className="mt-6 text-center text-sm text-gray-600">
                    Don’t have an account?
                    <a href="#" className="text-blue-600 font-medium hover:underline ml-1">
                        Sign up
                    </a>
                </p>
            </div>
        </div>
    );
}
