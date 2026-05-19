import React, { useState } from 'react'
import { register as registerApi } from "./api"
const Register = ({onRegister}) => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess('');
        try {
            const res = await registerApi({ name, email, password });
            setSuccess("Registration Succesfull! You can now login.")
            setEmail('');
            setPassword('');
            if (onRegister) onRegister();
        } catch (err) {
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError("Server error. Please Try again later after Checking again.")
            }
        };
    }
    return (
        <div className="grid gap-6">
            <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">Start fresh</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">Create your account</h2>
                <p className="mt-2 text-sm text-slate-600">Sign up to track your todos in one place.</p>
            </div>
            <form onSubmit={handleSubmit} className="grid gap-4">
                <div className="grid gap-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Name</label>
                    <input
                        type="text"
                        className="w-full rounded-2xl border border-slate-200 bg-white/90 px-4 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="grid gap-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email</label>
                    <input
                        type="email"
                        className="w-full rounded-2xl border border-slate-200 bg-white/90 px-4 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="grid gap-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Password</label>
                    <input
                        type="password"
                        className="w-full rounded-2xl border border-slate-200 bg-white/90 px-4 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />
                </div>
                {error && (
                    <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                        {error}
                    </div>
                )}
                {success && (
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                        {success}
                    </div>
                )}
                <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                    Register
                </button>
            </form>
        </div>
    )
}

export default Register