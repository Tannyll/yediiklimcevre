"use client";

import { useActionState } from "react";
import { Lock } from "lucide-react";
import { loginAction, type ActionFeedbackState } from "@/lib/actions/panel-actions";
import { Button } from "@/components/ui/Button";

const INITIAL_STATE: ActionFeedbackState = {};

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(loginAction, INITIAL_STATE);

  return (
    <form
      action={formAction}
      className="bg-paper border border-hairline p-7 sm:p-9 rounded-xs space-y-5"
    >
      <div className="space-y-1.5 border-b border-hairline pb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-600">
          Yönetici Girişi
        </p>
        <h1 className="font-editorial text-2xl text-forest-900">
          İçerik Yönetim Paneli
        </h1>
      </div>

      {state.error ? (
        <div
          role="alert"
          className="border border-red-200 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-800 rounded-xs"
        >
          {state.error}
        </div>
      ) : null}

      <div className="space-y-1.5">
        <label htmlFor="admin-email" className="block text-xs font-medium text-ink-900">
          Yönetici E-Posta
        </label>
        <input
          id="admin-email"
          name="email"
          type="email"
          required
          autoComplete="username"
          placeholder="admin@yediiklimcevre.com"
          className="w-full bg-paper border border-hairline px-3.5 py-2.5 text-sm text-ink-900 rounded-xs focus:border-forest-900 focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="admin-password" className="block text-xs font-medium text-ink-900">
          Şifre
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          placeholder="••••••••••••"
          className="w-full bg-paper border border-hairline px-3.5 py-2.5 text-sm text-ink-900 rounded-xs focus:border-forest-900 focus:outline-none"
        />
      </div>

      <Button type="submit" variant="primary" size="lg" disabled={isPending} className="w-full">
        <Lock className="h-4 w-4 text-gold-300" aria-hidden="true" />
        <span>{isPending ? "Doğrulanıyor..." : "Giriş Yap"}</span>
      </Button>
    </form>
  );
}
