import { Form } from '@inertiajs/react';

export default function Login() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12 text-slate-100">
            <div className="w-full max-w-md">
                <div className="mb-8">
                    <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">CRUD App</p>
                    <h1 className="mt-3 text-3xl font-semibold tracking-tight">Welcome back</h1>
                    <p className="mt-2 text-sm text-slate-400">Sign in to continue to your dashboard.</p>
                </div>

                <Form
                    action="/login"
                    method="post"
                    className="space-y-5 rounded-2xl border border-white/10 bg-white/5 p-7 shadow-2xl shadow-black/20"
                >
                    {({ errors, processing }) => (
                        <>
                            <div>
                                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-200">
                                    Email address
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="username"
                                    autoFocus
                                    required
                                    className="w-full rounded-lg border border-white/10 bg-slate-900 px-4 py-3 text-sm outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                                    placeholder="you@example.com"
                                />
                                {errors.email && <p className="mt-2 text-sm text-rose-400">{errors.email}</p>}
                            </div>

                            <div>
                                <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-200">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    className="w-full rounded-lg border border-white/10 bg-slate-900 px-4 py-3 text-sm outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                                    placeholder="Enter your password"
                                />
                                {errors.password && <p className="mt-2 text-sm text-rose-400">{errors.password}</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-lg bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {processing ? 'Signing in...' : 'Sign in'}
                            </button>
                        </>
                    )}
                </Form>

                <p className="mt-6 text-center text-xs text-slate-500">
                    Your account session is protected and encrypted.
                </p>
            </div>
        </main>
    );
}
