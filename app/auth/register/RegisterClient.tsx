"use client";

import Image from "next/image";
import { useRouteTransition } from "@/components/transition/RouteTransitionProvider";
import { useState } from "react";
import { register } from "@/lib/api";

export const metadata = {
  title: "Register - DuckzrStudios",
};

export default function RegisterPage() {

  const { navigate } =
    useRouteTransition();

  const [username, setUsername] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [acceptedTerms, setAcceptedTerms] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  // ============================================================
  // REGISTER
  // ============================================================

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) 
  {
    e.preventDefault();

    try 
    {

      setLoading(true);

      setError("");

      if (!acceptedTerms) {

        throw new Error(
          "You must accept the Terms of Service and Privacy Policy."
        );
      }

      await register(
        username,
        email,
        password
      );

      navigate(
        "/auth/login"
      );

    }
    catch (err: unknown) {

      if (err instanceof Error) {

        setError(
          err.message
        );

      }
      else {

        setError(
          "An unexpected error occurred."
        );
      }

    }
    finally {

      setLoading(false);
    }
  }

  // ============================================================
  // GOOGLE
  // ============================================================

  function RegisterGoogle()
  {
    window.location.href = "https://duckzr-studios-api-production.up.railway.app/api/auth/login/google";
  }

  // ============================================================
  // DISCORD
  // ============================================================

  function RegisterDiscord()
  {
    window.location.href = "https://duckzr-studios-api-production.up.railway.app/api/auth/login/discord";
  }

  return (

    <main
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-black
      "
    >

      {/* BACKGROUND */}

      <div className="absolute inset-0">

        <Image
          src="/DuckzrStudios_RegisterBG_Interface.png"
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

      {/* CONTENT */}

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
          py-20
        "
      >

        {/* LOGO */}

        <Image
          src="/WhiteLogo.png"
          alt="Duckzr"
          width={90}
          height={90}
          className="mb-8"
        />

        {/* CARD */}

        <div
          className="
            w-full
            max-w-[460px]
            overflow-hidden
            rounded-sm
            bg-[#e7e7e7]
            shadow-2xl
          "
        >

          {/* FORM */}

          <form
            className="
              space-y-4
              p-6
            "
            onSubmit={handleRegister}
          >

            <h1
              className="
                mb-6
                text-3xl
                font-bold
                text-black
              "
            >
              Create Account
            </h1>

            {error && (

              <div
                className="
                  mb-4
                  text-sm
                  text-red-500
                "
              >
                {error}
              </div>

            )}

            {/* USERNAME */}

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) =>
                setUsername(
                  e.target.value
                )
              }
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
            />

            {/* EMAIL */}

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              autoComplete="email"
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
            />

            {/* PASSWORD */}

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              autoComplete="new-password"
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
            />

            {/* TERMS */}

            <label
              className="
                flex
                items-start
                gap-3
                text-sm
                text-black/70
              "
            >

              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) =>
                  setAcceptedTerms(
                    e.target.checked
                  )
                }
                disabled={loading}
                className="mt-1"
              />

              <span>
                I agree to the Terms of Service and Privacy Policy.
              </span>

            </label>

            {/* REGISTER BUTTON */}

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
                  ? "Creating Account..."
                  : "Register"
              }

            </button>

          </form>

          {/* SOCIAL */}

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
                text-black
              "
            >
              Register using
            </p>

            <div className="flex gap-3">

              {/* GOOGLE */}

              <button
                type="button"
                onClick={RegisterGoogle}
                className="
                  flex
                  h-[54px]
                  flex-1
                  items-center
                  justify-center
                  gap-3
                  bg-white
                  text-black
                  transition
                  hover:bg-black
                  hover:text-white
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
                onClick={RegisterDiscord}
                className="
                  flex
                  h-[54px]
                  flex-1
                  items-center
                  justify-center
                  gap-3
                  bg-[#5865F2]
                  text-white
                  transition
                  hover:opacity-90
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

        {/* LOGIN */}

        <div
          className="
            mt-6
            text-sm
            text-white/80
          "
        >

          Already have an account?{" "}

          <button
            type="button"
            onClick={() =>
              navigate(
                "/auth/login"
              )
            }
            className="
              font-semibold
              text-[#ff0000]
            "
          >
            Sign In
          </button>

        </div>

      </div>

    </main>
  );
}