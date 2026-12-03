import React, { useState, useEffect } from "react";
import { Eye, EyeOff, Copy, Pencil, Trash2 } from "lucide-react";
import { v4 as uuidv4 } from 'uuid';

const API_URL = "https://passop-labf.onrender.com/";

function Manager() {
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setPasswordArray] = useState([]);
  const [copiedText, setCopiedText] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [savedMessage, setSavedMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const getPasswords = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setPasswordArray(data);
  };

  useEffect(() => {
    getPasswords();
  }, []);

  const savePassword = async () => {
    if (!form.site.trim() || !form.username.trim() || !form.password.trim()) {
      setErrorMessage("Please fill all fields before saving!");
      setTimeout(() => {
        setErrorMessage("");
      }, 2000);
      return;
    }

    const newEntry = { ...form, id: uuidv4() };

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newEntry),
    });

    setPasswordArray([...passwordArray, newEntry]);
    setForm({ site: "", username: "", password: "" });
    setSavedMessage("Password saved!");
    setTimeout(() => {
      setSavedMessage("");
    }, 2000);
  };

  const deletePassword = (id) => {
    console.log("Deleting password with id: ", id);
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;

    await fetch(API_URL, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: deleteId }),
    });

    setPasswordArray(passwordArray.filter((item) => item.id !== deleteId));
    setDeleteId(null);
  };

  const editPassword = (id) => {
    console.log("Editing password with id: ", id);
    setForm(passwordArray.find((item) => item.id === id));
    setPasswordArray(passwordArray.filter((item) => item.id !== id));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => {
      setCopiedText("");
    }, 2000);
  };

  return (
    <div className="relative max-w-5xl mx-auto px-4 py-6">
      <div className="fixed inset-0 -z-10 bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]" />

      <style>{`
        @keyframes confirmPop {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        .confirm-backdrop {
          position: fixed;
          inset: 0;
          z-index: 50;
          display: grid;
          place-items: center;
          background: rgba(2, 6, 23, 0.35);
          backdrop-filter: blur(6px);
        }

        .confirm-modal {
          border-radius: 1rem;
          padding: 1.5rem;
          text-align: center;
          background: rgba(255, 255, 255, 0.88);
          border: 1px solid rgba(59, 130, 246, 0.35);
          backdrop-filter: blur(20px);
          animation: confirmPop 0.2s ease forwards;
        }
      `}</style>

      {deleteId && (
        <div className="confirm-backdrop">
          <div className="confirm-modal">
            <p className="text-sm font-semibold text-slate-900">
              Are you really want to delete ?
            </p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="rounded-full border border-blue-500/30 bg-white/80 px-4 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="rounded-full bg-linear-to-r from-blue-600 to-indigo-600 px-4 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="fixed top-5 right-5 z-50 rounded-2xl backdrop-blur-xl bg-linear-to-r from-rose-600/90 via-red-500/90 to-pink-600/90 border border-rose-200/40 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-950/20 flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-rose-200" />
          <span>{errorMessage}</span>
        </div>
      )}

      {savedMessage && (
        <div className="fixed top-5 right-5 z-50 rounded-2xl backdrop-blur-xl bg-linear-to-r from-blue-600/85 via-sky-500/85 to-indigo-600/85 border border-blue-200/40 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-950/20 flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-cyan-200" />
          <span>{savedMessage}</span>
        </div>
      )}

      {copiedText && (
        <div className="fixed top-5 right-5 z-50 rounded-2xl backdrop-blur-xl bg-linear-to-r from-blue-600/85 via-sky-500/85 to-indigo-600/85 border border-blue-200/40 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-950/20 flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-cyan-200" />
          <span>
            Copied to clipboard: <strong className="font-mono">{copiedText}</strong>
          </span>
        </div>
      )}

      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          <span className="text-blue-600">&lt;</span>Pass<span className="text-blue-600">OP/&gt;</span>
        </h1>
        <p className="text-sm text-slate-600 mt-1">Your modern, secure password vault</p>
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="rounded-2xl backdrop-blur-xl bg-linear-to-r from-blue-600/15 via-sky-500/10 to-indigo-600/15 border border-blue-500/30 shadow-lg shadow-indigo-900/10 p-6 md:p-8 flex flex-col gap-5"
      >
        <input
          name="site"
          value={form.site}
          onChange={handleChange}
          placeholder="Enter Website URL or Name"
          id="site"
          className="w-full rounded-xl bg-white/80 backdrop-blur-md border border-blue-500/30 px-4 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Enter Username"
            id="username"
            className="w-full rounded-xl bg-white/80 backdrop-blur-md border border-blue-500/30 px-4 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter Password"
              id="password"
              className="w-full rounded-xl bg-white/80 backdrop-blur-md border border-blue-500/30 px-4 py-2.5 pr-11 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              aria-label={show ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600 hover:text-indigo-600 transition cursor-pointer"
            >
              {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>
        <button
          type="submit"
          onClick={savePassword}
          className="self-center px-8 py-2.5 rounded-full bg-linear-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold shadow-md transition duration-300 cursor-pointer hover:from-violet-500 hover:to-fuchsia-500 hover:shadow-lg hover:shadow-fuchsia-500/30"
        >
          + Save Password
        </button>
      </form>

      {/* Saved Passwords Section */}
      <div className="mt-10 rounded-2xl backdrop-blur-xl bg-white/65 border border-blue-500/30 shadow-lg overflow-x-auto">
        {passwordArray.length === 0 ? (
          <p className="p-6 text-center text-sm font-medium text-slate-600">
            No password saved
          </p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-linear-to-r from-blue-600/15 to-indigo-600/15 text-slate-900 border-b border-blue-500/20">
              <tr>
                <th className="py-3 px-5">Site</th>
                <th className="py-3 px-5">Username</th>
                <th className="py-3 px-5">Password</th>
                <th className="py-3 px-5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-500/15 text-slate-800">
              {passwordArray.map((item) => (
                <tr key={item.id} className="hover:bg-blue-500/10 transition">
                  <td className="py-3 px-5 font-medium">
                    <div className="flex items-center gap-2">
                      <a href={item.site} target="_blank">{item.site}</a>
                      <Copy onClick={() => copyText(item.site)} className="w-4 h-4 cursor-pointer" />
                    </div>
                  </td>
                  <td className="py-3 px-5">
                    <div className="flex items-center gap-2">
                      <span>{item.username}</span>
                      <Copy onClick={() => copyText(item.username)} className="w-4 h-4 cursor-pointer" />
                    </div>
                  </td>
                  <td className="py-3 px-5 font-mono">
                    <div className="flex items-center gap-2">
                      <span>{item.password}</span>
                      <Copy onClick={() => copyText(item.password)} className="w-4 h-4 cursor-pointer" />
                    </div>
                  </td>
                  <td className="py-3 px-5">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Edit password"
                        onClick={() => {editPassword(item.id)}}
                        className="text-blue-600 hover:text-indigo-600 transition cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Delete password"
                        onClick={() => {deletePassword(item.id)}}
                        className="text-red-600 hover:text-red-700 transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Manager;