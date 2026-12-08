import { Form } from '@inertiajs/react';

interface Props {
    name: string;
    email: string;
    isSuperAdmin: boolean;
}

export default function Dashboard({ name, email, isSuperAdmin }: Props) {
    return (
        <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
            <div className="mx-auto max-w-5xl">
                <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                    <div>
                        <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">CRUD App</p>
                        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Dashboard</h1>
                    </div>
                    <Form action="/logout" method="post">
                        {({ processing }) => (
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-rose-400/60 hover:text-rose-300 disabled:opacity-60"
                            >
                                {processing ? 'Logging out...' : 'Log out'}
                            </button>
                        )}
                    </Form>
                </header>

                <section className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-7">
                    <p className="text-sm text-slate-400">Signed in as</p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                        <h2 className="text-2xl font-semibold">{name}</h2>
                        {isSuperAdmin && (
                            <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold tracking-wide text-cyan-300">
                                SUPER ADMIN
                            </span>
                        )}
                    </div>
                    <p className="mt-2 text-slate-400">{email}</p>
                </section>
            </div>
        </main>
    );
}
