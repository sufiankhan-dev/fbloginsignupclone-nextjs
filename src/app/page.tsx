"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";

export default function Home() {
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!emailOrPhone.trim() || !password) {
      setMessage("Please enter your email or phone number and password.");
      return;
    }

    if (password.length < 6) {
      setMessage("Your password must be at least 6 characters long.");
      return;
    }

    setMessage("This is a UI clone — the login form isn't connected to a server yet.");
  };

  return (
    <main className="bg-gray-200 min-h-screen flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0 px-4 py-10">
      {/* Left Side */}
      <section className="text-2xl md:text-3xl w-full md:w-1/2 md:px-10 md:mb-20 text-center md:text-left">
        {/* Local SVG served as-is; unoptimized avoids the image optimizer's SVG restriction. */}
        <Image
          src="/pictures/facebook.svg"
          alt="Facebook logo"
          height={100}
          width={300}
          priority
          unoptimized
          className="mx-auto md:mx-0 h-auto w-[220px] md:w-[300px]"
        />
        <p className="md:ml-8 mt-2 md:-mt-3 text-gray-800">
          Facebook helps you connect and share with the people in your life.
        </p>
      </section>

      {/* Right Side */}
      <section className="w-full md:w-1/3 max-w-md">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white flex flex-col rounded-xl p-5 w-full shadow-md"
        >
          <label htmlFor="email" className="sr-only">
            Email address or phone number
          </label>
          <input
            id="email"
            name="email"
            type="text"
            autoComplete="username"
            value={emailOrPhone}
            onChange={(event) => {
              setEmailOrPhone(event.target.value);
              if (message) setMessage("");
            }}
            className="my-2 border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm"
            placeholder="Email address or phone number"
          />

          <label htmlFor="password" className="sr-only">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (message) setMessage("");
            }}
            className="my-2 border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm"
            placeholder="Password"
          />

          {message && (
            <p role="status" className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2 my-1">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="bg-blue-600 py-2 my-2 font-bold text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
          >
            Log in
          </button>

          <button type="button" className="text-blue-600 cursor-pointer text-sm hover:underline my-2 text-center">
            Forgotten password?
          </button>

          <span className="my-2">
            <hr />
          </span>

          <button
            type="button"
            className="bg-green-500 py-2 my-2 font-bold text-white rounded-md hover:bg-green-600 w-fit px-4 mx-auto focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2"
          >
            Create new account
          </button>
        </form>
      </section>
    </main>
  );
}
