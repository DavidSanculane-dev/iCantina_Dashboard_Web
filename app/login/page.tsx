"use client";

import Link from "next/link";
import { useFormState, useFormStatus } from "react-dom";
import { loginAction, type LoginState } from "./actions";
import Footer from "@/components/Footer";
import Image from "next/image";


const initialState: LoginState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-xl bg-brand-green py-3 font-semibold text-white transition hover:bg-brand-greenDark disabled:opacity-60"
    >
      {pending ? "Entrando..." : "Entrar"}
    </button>
  );
}

export default function LoginPage() {
  const [state, formAction] = useFormState(loginAction, initialState);

 return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-brand-bg px-4">
      
      {/* 🧭 BOTÃO DE RETORNO À PÁGINA INICIAL */}
      <div className="absolute top-6 left-6 z-50">
        <Link 
          href="/" 
          className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-green transition-colors group bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl"
        >
          <span className="inline-block transition-transform group-hover:-translate-x-1">←</span> 
          Voltar à Página Inicial
        </Link>
      </div>

      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-8 flex flex-col items-center gap-2">
          {/* 🟢 Fundo verde sólido da marca com tamanho de texto grande (text-2xl) */}
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green shadow-sm select-none text-2xl">
            🍽️
          </div>
          
          <h1 className="text-2xl font-bold text-brand-greenDark">iCantina</h1>
          <p className="text-sm text-slate-500">Relatórios e Histórico de Refeições</p>
        </div>

        <form action={formAction} className="flex flex-col gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">
              Usuario
            </label>
            <input
              name="username"
              type="text"
              required
              autoComplete="username"
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:border-brand-green"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">
              Senha
            </label>
            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:border-brand-green"
            />
          </div>

          {state?.error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
              {state.error}
            </p>
          )}

          <SubmitButton />
        </form>
      </div>

      <Footer />
    </div>
  );
}