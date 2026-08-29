"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthCallbackPage() {

  const router = useRouter();

  const [provider, setProvider] =
    useState("");

  const [username, setUsername] =
    useState("");

  const [tag, setTag] =
    useState("");

  const [avatar, setAvatar] =
    useState("");

  const [providerUsername, setProviderUsername] =
    useState("");

  const [providerAvatar, setProviderAvatar] =
    useState("");

  const [isValidLogin, setIsValidLogin] =
    useState(false);

  // ============================================================
  // CALLBACK
  // ============================================================

  useEffect(() => {

    const params =
      new URLSearchParams(
        window.location.search
      );

    const token =
      params.get("token");

    const username =
      params.get("username");

    const tag =
      params.get("tag");

    const avatar =
      params.get("avatar");

    const provider =
      params.get("provider");

    const providerUsername =
      params.get("providerUsername");

    const providerAvatar =
      params.get("providerAvatar");

    // ============================================================
    // VALIDATE CALLBACK
    // ============================================================

    if (
      !token ||
      !username ||
      !provider
    ) {

      setIsValidLogin(false);

      return;
    }

    const normalizedProvider =
      provider.toLowerCase();

    // ============================================================
    // TOKEN
    // ============================================================

    localStorage.setItem(
      "duckzr_token",
      token
    );

    // ============================================================
    // USER
    // ============================================================

    const duckzrUser = {

      username:
        username ?? "",

      tag:
        tag ?? "",

      avatar:
        avatar ?? "",

      provider:
        normalizedProvider,

      providerUsername:
        providerUsername ?? "",

      providerAvatar:
        providerAvatar ?? ""
    };

    localStorage.setItem(
      "duckzr_user",
      JSON.stringify(
        duckzrUser
      )
    );

    // ============================================================
    // PROVIDER STATE
    // ============================================================

    if (
      normalizedProvider === "google"
    ) {

      localStorage.setItem(
        "duckzr_google",
        JSON.stringify({
          connected: true
        })
      );
    }

    if (
      normalizedProvider === "discord"
    ) {

      localStorage.setItem(
        "duckzr_discord",
        JSON.stringify({
          connected: true
        })
      );
    }

    // ============================================================
    // UI STATE
    // ============================================================

    setProvider(
      normalizedProvider
    );

    setUsername(
      username ?? ""
    );

    setTag(
      tag ?? ""
    );

    setAvatar(
      avatar ?? ""
    );

    setProviderUsername(
      providerUsername ?? ""
    );

    setProviderAvatar(
      providerAvatar ?? ""
    );

    setIsValidLogin(true);

    // ============================================================
    // LAUNCHER CALLBACK
    // ============================================================

    const timer =
      window.setTimeout(() => {

        try {

          window.location.href =
            "duckzr://auth-success";

        }
        catch {

          // O usuário pode estar acessando pelo navegador/site.
        }

      }, 2500);

    return () => {

      window.clearTimeout(
        timer
      );
    };

  }, []);

  // ============================================================
  // OPEN SETTINGS
  // ============================================================

  function OpenSettings() {

    router.push(
      "/settings"
    );
  }

  // ============================================================
  // PROVIDER
  // ============================================================

  const providerName =
    provider === "discord"
      ? "Discord"
      : provider === "google"
        ? "Google"
        : "Account";

  const providerLogo =
    provider === "discord"
      ? "/icons/Discord-Logo-White.png"
      : provider === "google"
        ? "/icons/logo_Google_FullColor_3x_830x271px.original.png"
        : "/DSCompact.png";

  // ============================================================
  // DUCKZR AVATAR
  // ============================================================

  const duckzrAvatar =
    avatar
      ? avatar.startsWith("http")
        ? avatar
        : `https://duckzr-studios-api-production.up.railway.app/avatars/${avatar}`
      : "/default.png";

  // ============================================================
  // INVALID CALLBACK
  // ============================================================

  if (!isValidLogin) {

    return (

      <main
        className="
          relative
          h-screen
          overflow-hidden
          bg-black
          text-white
          flex
          items-center
          justify-center
        "
      >

        <div
          className="
            absolute
            inset-0
            bg-cover
            bg-center
            opacity-30
          "
          style={{
            backgroundImage:
              "url('/images/settings/DuckzrStudios_LoginBG_Interface.png')"
          }}
        />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-b
            from-black/40
            to-black
          "
        />

        <div
          className="
            relative
            z-20
            w-[560px]
            rounded-3xl
            border
            border-white/10
            bg-white/5
            backdrop-blur-xl
            p-10
            text-center
            shadow-2xl
          "
        >

          <Image
            src="/DSCompact.png"
            alt="Duckzr Studios"
            width={110}
            height={110}
            className="mx-auto"
          />

          <h1
            className="
              mt-5
              text-3xl
              font-black
            "
          >
            Authentication failed
          </h1>

          <p
            className="
              mt-4
              text-white/55
            "
          >
            We couldn't complete your login.
            Please return and try again.
          </p>

          <button
            onClick={() =>
              router.push("/login")
            }
            className="
              mt-8
              h-12
              px-8
              rounded-xl
              bg-white
              text-black
              font-bold
              transition
              hover:scale-[1.03]
              active:scale-[0.98]
            "
          >
            Back to Login
          </button>

        </div>

      </main>
    );
  }

  // ============================================================
  // PAGE
  // ============================================================

  return (

    <main
      className="
        relative
        h-screen
        overflow-hidden
        bg-black
        text-white
        flex
        items-center
        justify-center
      "
    >

      {/* BACKGROUND */}

      <div
        className="
          absolute
          inset-0
          bg-cover
          bg-center
          opacity-30
        "
        style={{
          backgroundImage:
            "url('/images/settings/DuckzrStudios_LoginBG_Interface.png')"
        }}
      />

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-b
          from-black/40
          to-black
        "
      />

      {/* ======================================================== */}
      {/* TOP LEFT */}
      {/* ======================================================== */}

      <div
        className="
          absolute
          top-0
          left-8
          flex
          items-center
          gap-4
          z-20
        "
      >

        <Image
          src="/DSCompact.png"
          alt="Duckzr Studios"
          width={200}
          height={200}
        />

        <span
          className="
            text-white/30
            text-2xl
          "
        >
          ×
        </span>

        <Image
          src={providerLogo}
          alt={providerName}
          width={200}
          height={200}
          className="
            object-contain
            max-h-[90px]
            max-w-[180px]
          "
        />

      </div>

      {/* ======================================================== */}
      {/* CARD */}
      {/* ======================================================== */}

      <div
        className="
          relative
          z-20
          w-[680px]
          rounded-3xl
          border
          border-white/10
          bg-white/5
          backdrop-blur-xl
          p-10
          shadow-2xl
        "
      >

        <div
          className="
            flex
            flex-col
            items-center
            text-center
          "
        >

          {/* AVATARS */}

          <div
            className="
              mb-6
              flex
              items-center
              gap-4
            "
          >

            <Image
              src={duckzrAvatar}
              alt="Duckzr account"
              width={82}
              height={82}
              className="
                h-[82px]
                w-[82px]
                rounded-full
                object-cover
              "
            />

            {
              providerAvatar && (

                <>

                  <span
                    className="
                      text-white/25
                      text-xl
                    "
                  >
                    +
                  </span>

                  <Image
                    src={providerAvatar}
                    alt={`${providerName} account`}
                    width={82}
                    height={82}
                    unoptimized
                    className="
                      h-[82px]
                      w-[82px]
                      rounded-full
                      border
                      border-white/20
                      object-cover
                    "
                  />

                </>

              )
            }

          </div>

          {/* TITLE */}

          <h1
            className="
              text-5xl
              font-black
              tracking-tight
            "
          >
            You're all set!
          </h1>

          {/* ACCOUNT */}

          <p
            className="
              mt-5
              text-lg
              text-white/70
              leading-relaxed
              max-w-[520px]
            "
          >

            Your account

            <span
              className="
                text-white
                font-semibold
              "
            >
              {" "}
              {username}

              {
                tag
                  ? `#${tag}`
                  : ""
              }
            </span>

            {" "}has been successfully linked with{" "}

            <span
              className="
                text-white
                font-semibold
              "
            >
              {providerName}
            </span>.

          </p>

          {/* PROVIDER USER */}

          {
            providerUsername && (

              <p
                className="
                  mt-3
                  text-sm
                  text-white/40
                "
              >
                Connected as{" "}

                <span
                  className="
                    text-white/65
                    font-medium
                  "
                >
                  {providerUsername}
                </span>

              </p>

            )
          }

          {/* DESCRIPTION */}

          <p
            className="
              mt-6
              text-sm
              text-white/45
              max-w-[560px]
              leading-relaxed
            "
          >

            Now you’ve got even more ways to squad up.
            See which of your friends play Duckzr,
            send invites instantly and sync your
            social experience directly with your account.

          </p>

          {/* SETTINGS */}

          <button
            onClick={OpenSettings}
            className="
              mt-10
              h-14
              px-10
              rounded-2xl
              bg-white
              text-black
              font-bold
              text-lg
              transition-all
              hover:scale-[1.03]
              active:scale-[0.98]
            "
          >
            Manage Account
          </button>

          <p
            className="
              mt-6
              text-xs
              text-white/30
            "
          >
            Opening Duckzr Hub...
          </p>

        </div>

      </div>

    </main>
  );
}