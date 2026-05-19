import React, { useState } from 'react'
import { createTodo, deleteTodo, getTodos, login, setAuthToken, updateTodo } from './api'
import Register from './Register';

const TodoApp = () => {
    const [token, setToken] = useState("")
    const [todos, setTodos] = useState([]);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState("")
    const [title, SetTitle] = useState("")
    const [error, setError] = useState("")
    const [showRegister, setShowRegister] = useState(false)
    const [loading, setLoading] = useState(false)

    const [editId, setEditId] = useState(null)
    const [editTitle, setEditTitle] = useState(null)

    const fetchTodos = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await getTodos();
            setTodos(res.data.data);
            console.log(res.data)
            console.log(res.data.data);
        } catch (error) {
            setError("Failed to fetch todos");
        } finally {
            setLoading(false)
        }
    }

    React.useEffect(() => {
        let ignore = false;
        const fetchAndSetTodos = async () => {
            if (token) {
                setAuthToken(token);
                try {
                    setLoading(true);
                    setError("");
                    const res = await getTodos();
                    if (!ignore) setTodos(res.data.data);
                } catch (error) {
                    if (!ignore) setError("Failed to fetch todos");
                } finally {
                    if (!ignore) setLoading(false);
                }
            } else {
                setTodos([])
            }
        }
        fetchAndSetTodos();
        return () => { ignore = true };
    }, [token])

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const res = await login({ email, password });
            setToken(res.data.token);
        } catch (error) {
            setError(error.response?.data?.message || "Login Failed");
        } finally {
            setLoading(false);
        }
    }



    const handleAdd = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            await createTodo({ title });
            SetTitle("");
            fetchTodos();
        } catch (error) {
            setError("Failed to add todo");
        } finally {
            setLoading(false);
        }
    }

    const handleDelete = async (id) => {
        setLoading(true);
        setError("");
        try {
            await deleteTodo(id);
            fetchTodos();
        } catch (error) {
            setError("Unable to delete Todo");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-cyan-50 text-slate-900">
            <div className="relative min-h-screen overflow-hidden">
                <div className="pointer-events-none absolute -top-24 right-[-6rem] h-72 w-72 rounded-full bg-amber-200/40 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 left-[-6rem] h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl" />
                <div className="relative z-10 mx-auto flex   min-h-screen max-w-4xl flex-col px-6 py-12 text-left sm:py-16">
                    <header className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">Focus Mode</p>
                            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                                Todo App
                            </h1>
                            <p className="mt-2 max-w-xl text-sm text-slate-600">
                                Keep your tasks crisp, organized, and moving.
                            </p>
                        </div>
                        {loading && (
                            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-600 shadow-sm ring-1 ring-slate-200/70 backdrop-blur motion-safe:animate-pulse">
                                Syncing
                                <span className="h-2 w-2 rounded-full bg-amber-400" />
                            </div>
                        )}
                    </header>

                    <div className="rounded-3xl border border-slate-200/70 bg-white/80 p-6 shadow-xl backdrop-blur sm:p-8 motion-safe:animate-[fade-in_0.4s_ease-out]">
                        {!token ? (
                            <div className="grid gap-6">
                                {showRegister ? (
                                    <>
                                        <Register onRegister={() => setShowRegister(false)} />
                                        <button
                                            type="button"
                                            onClick={() => setShowRegister(false)}
                                            className="text-left text-sm font-semibold text-slate-600 underline decoration-amber-400/80 underline-offset-4 transition hover:text-slate-900"
                                        >
                                            Already Have an Account? Login
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <form onSubmit={handleLogin} className="grid gap-4">
                                            <div className="grid gap-2">
                                                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email</label>
                                                <input
                                                    type="email"
                                                    placeholder="you@example.com"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    required
                                                    className="w-full rounded-2xl border border-slate-200 bg-white/90 px-4 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                                                />
                                            </div>
                                            <div className="grid gap-2">
                                                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Password</label>
                                                <input
                                                    type="password"
                                                    placeholder="Enter your password"
                                                    value={password}
                                                    onChange={(e) => setPassword(e.target.value)}
                                                    required
                                                    className="w-full rounded-2xl border border-slate-200 bg-white/90 px-4 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                                                />
                                            </div>
                                            <button
                                                type="submit"
                                                disabled={loading}
                                                className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                Login
                                            </button>
                                            {error && (
                                                <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                                                    {error}
                                                </div>
                                            )}
                                        </form>
                                        <button
                                            onClick={() => setShowRegister(true)}
                                            className="text-left text-sm font-semibold text-slate-600 underline decoration-amber-400/80 underline-offset-4 transition hover:text-slate-900"
                                        >
                                            Don't have an account? Register
                                        </button>
                                    </>
                                )}
                            </div>
                        ) : (
                            <div className="grid gap-6">
                                <form onSubmit={handleAdd} className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                                    <div className="grid gap-2">
                                        <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">New Task</label>
                                        <input
                                            type="text"
                                            placeholder="Add a new todo"
                                            value={title}
                                            onChange={(e) => SetTitle(e.target.value)}
                                            required
                                            disabled={loading}
                                            className="w-full rounded-2xl border border-slate-200 bg-white/90 px-4 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-200 disabled:cursor-not-allowed disabled:opacity-60"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="inline-flex items-center justify-center rounded-full bg-amber-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-amber-500/30 transition hover:-translate-y-0.5 hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        Add
                                    </button>
                                </form>
                                {error && (
                                    <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                                        {error}
                                    </div>
                                )}
                                <ul className="grid gap-3">
                                    {todos.length === 0 ? (
                                        <li className="rounded-2xl border border-dashed border-slate-200 bg-white/60 px-4 py-6 text-sm text-slate-500">
                                            No todos yet. Add your first task to get started.
                                        </li>
                                    ) : (
                                        todos.map((todo) => (
                                            <li
                                                key={todo._id}
                                                className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                                            >
                                                <span className="font-medium text-slate-800">{todo.title}</span>
                                                <button
                                                    onClick={() => handleDelete(todo._id)}
                                                    disabled={loading}
                                                    className="inline-flex items-center rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-500 transition hover:border-rose-300 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
                                                >
                                                    Delete
                                                </button>
                                            </li>
                                        ))
                                    )}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TodoApp