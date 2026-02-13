"use client";

import { useState } from "react";
import { Card, Input } from "src/components";

export function InputDisplay() {
  const [inputValue, setInputValue] = useState("");

  return (
    <Card hover shadow="lg">
      <Card.Header>
        <h2 className="text-2xl font-semibold text-gray-900">Input</h2>
        <p className="text-sm text-gray-600 mt-1">
          Form inputs with validation and icons
        </p>
      </Card.Header>
      <Card.Body>
        <div className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="Enter your email"
            fullWidth
            prefixIcon={
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-label="Email icon"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            }
            value={inputValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setInputValue(e.target.value)
            }
          />
          <Input
            label="Password"
            type="password"
            placeholder="Enter password"
            state="success"
            helperText="Password strength: Strong"
            fullWidth
          />
          <Input
            label="Username"
            placeholder="Choose username"
            error="This username is already taken"
            fullWidth
          />
        </div>
      </Card.Body>
    </Card>
  );
}
