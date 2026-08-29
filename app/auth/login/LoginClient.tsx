"use client";

import Image from "next/image";
import { useState } from "react";

import { useRouteTransition } from "@/components/transition/RouteTransitionProvider";
import { useAuth } from "@/contexts/AuthContext";
import { login } from "@/lib/api";

export default function LoginPage() {

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const { navigate } =
    useRouteTransition();

  const {
    setUser,
    setToken
  } = useAuth();

  // ============================================================
  // NORMAL LOGIN
  // ============================================================

  async function handleLogin(
    e: React.FormEvent<HTMLFormElement>
  ) {

    e.preventDefault();

    try {

      setLoading(true);

      setError("");

      const user =
        await login(
          username,
          password
        );

      if (!user.token) {

        throw new Error(
          "The API did not return an authentication token."
        );
      }

      // Remove sessão anterior.
      localStorage.removeItem(
        "duckzr_user"
      );

      localStorage.removeItem(
        "duckzr_token"
      );

      // Salva usuário.
      localStorage.setItem(
        "duckzr_user",
        JSON.stringify(user)
      );

      // Salva JWT.
      localStorage.setItem(
        "duckzr_token",
        user.token
      );

      // Atualiza AuthContext.
      setUser(user);

      setToken(
        user.token
      );

      navigate("/");

    }
    catch (err: unknown)
    {
      if (err instanceof Error) 
      {
        setError(err.message);
      }
      else 
      {
        setError("An unexpected error occurred.");
      }

    }
    finally {

      setLoading(false);
    }
  }

  // ============================================================
  // GOOGLE
  // ============================================================

  function LoginGoogle() {

    window.location.href = "https://duckzr-studios-api-production.up.railway.app/api/auth/login/google";
  }

  // ============================================================
  // DISCORD
  // ============================================================

  function LoginDiscord() {

    window.location.href = "https://duckzr-studios-api-production.up.railway.app/api/auth/login/discord";
  }

  // ============================================================
  // PAGE
  // ============================================================

  return (

    <main
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-black
      "
    >

      {/* ====================================================== */}
      {/* BACKGROUND */}
      {/* ====================================================== */}

      <div
        className="
          absolute
          inset-0
        "
      >

        <Image
          src="/DuckzrStudios_LoginBG_Interface.png"
          alt="Background"
          fill
          priority
          className="
            object-cover
            opacity-60
          "
        />

      </div>

      {/* DARK OVERLAY */}

      <div
        className="
          absolute
          inset-0
          bg-black/40
        "
      />

      {/* ====================================================== */}
      {/* CONTENT */}
      {/* ====================================================== */}

      <div
        className="
          relative
          z-10
          flex
          min-h-screen
          flex-col
          items-center
          justify-center
          px-6
        "
      >

        {/* LOGO */}

        <Image
          src="/WhiteLogo.png"
          alt="Duckzr Studios"
          width={90}
          height={90}
          className="mb-8"
          priority
        />

        {/* ==================================================== */}
        {/* CARD */}
        {/* ==================================================== */}

        <div
          className="
            w-full
            max-w-[420px]
            overflow-hidden
            rounded-sm
            bg-[#e7e7e7]
            shadow-2xl
          "
        >

          {/* ================================================== */}
          {/* FORM */}
          {/* ================================================== */}

          <form
            className="
              space-y-4
              p-6
            "
            onSubmit={handleLogin}
          >

            <h1
              className="
                mb-6
                text-3xl
                font-bold
                text-black
              "
            >
              Sign In
            </h1>

            {/* ERROR */}

            {
              error && (

                <div
                  className="
                    mb-4
                    text-sm
                    text-red-500
                  "
                >
                  {error}
                </div>
              )
            }

            {/* USERNAME */}

            <input
              type="text"
              placeholder="Username"
              autoComplete="username"
              required
              disabled={loading}
              className="
                h-[52px]
                w-full
                border
                border-black/10
                bg-white
                px-4
                text-black
                outline-none
                transition
                focus:border-black
                disabled:opacity-60
              "
              value={username}
              onChange={(e) =>
                setUsername(
                  e.target.value
                )
              }
            />

            {/* PASSWORD */}

            <input
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              required
              disabled={loading}
              className="
                h-[52px]
                w-full
                border
                border-black/10
                bg-white
                px-4
                text-black
                outline-none
                transition
                focus:border-black
                disabled:opacity-60
              "
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
            />

            {/* OPTIONS */}

            <div
              className="
                flex
                items-center
                justify-between
                text-sm
              "
            >

              <label
                className="
                  flex
                  items-center
                  gap-2
                  text-black/70
                "
              >

                <input
                  type="checkbox"
                />

                Keep me signed in

              </label>

              <button
                type="button"
                onClick={() =>
                  navigate(
                    "/auth/forgot-password"
                  )
                }
                className="
                  text-black/70
                  transition
                  hover:text-black
                "
              >
                Forgot password?
              </button>

            </div>

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="
                flex
                h-[54px]
                w-full
                items-center
                justify-center
                bg-black
                text-white
                transition
                hover:bg-[#333]
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            >

              {
                loading
                  ? "Signing in..."
                  : "Sign In"
              }

            </button>

          </form>

          {/* ================================================== */}
          {/* SOCIAL */}
          {/* ================================================== */}

          <div
            className="
              border-t
              border-black/10
              bg-[#dcdcdc]
              p-6
            "
          >

            <p
              className="
                mb-4
                text-center
                text-sm
                text-black/70
              "
            >
              Sign in using
            </p>

            <div
              className="
                flex
                gap-3
              "
            >

              {/* GOOGLE */}

              <button
                type="button"
                onClick={LoginGoogle}
                className="
                  flex
                  h-[58px]
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-full
                  bg-white
                  font-semibold
                  text-black
                  transition-all
                  duration-300
                  hover:scale-[1.02]
                "
              >

                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt=""
                  width="20"
                  height="20"
                />

                Google

              </button>

              {/* DISCORD */}

              <button
                type="button"
                onClick={LoginDiscord}
                className="
                  flex
                  h-[58px]
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-full
                  bg-[#F2F3F5]
                  font-semibold
                  text-black
                  transition-all
                  duration-300
                  hover:scale-[1.02]
                "
              >

                <img
                  src="https://www.svgrepo.com/show/353655/discord-icon.svg"
                  alt=""
                  width="20"
                  height="20"
                />

                Discord

              </button>

            </div>

          </div>

        </div>

        {/* ==================================================== */}
        {/* REGISTER */}
        {/* ==================================================== */}

        <div
          className="
            mt-6
            text-sm
            text-white/80
          "
        >

          Don&apos;t have an account?{" "}

          <button
            type="button"
            onClick={() =>
              navigate(
                "/auth/register"
              )
            }
            className="
              font-semibold
              text-[#ff0000]
            "
          >
            Create a new account
          </button>

        </div>

      </div>

    </main>
  );
}