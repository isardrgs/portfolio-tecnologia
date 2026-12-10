"use client";

import React from "react";

export type TechIconId =
  | "python"
  | "javascript"
  | "typescript"
  | "java"
  | "c"
  | "sql"
  | "html"
  | "css"
  | "tailwind"
  | "react"
  | "nextjs"
  | "fastapi"
  | "electron"
  | "pandas"
  | "scikitlearn"
  | "opencv"
  | "git";

/**
 * Crisp geometric vector icons for core technologies (zero AI-generated images).
 */
export function TechIcon({
  id,
  className = "w-8 h-8",
}: {
  id: TechIconId;
  className?: string;
}) {
  switch (id) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 2C7.4 2 7.8 3.9 7.8 3.9V6H12.1V6.8H5.8C5.8 6.8 3 6.5 3 11C3 15.5 5.4 15.3 5.4 15.3H7V13.1C7 13.1 6.9 10.6 9.5 10.6H13.7C13.7 10.6 16.1 10.6 16.1 8.3V4.4C16.1 4.4 16.5 2 11.9 2ZM9.6 3.5C10.1 3.5 10.5 3.9 10.5 4.4C10.5 4.9 10.1 5.3 9.6 5.3C9.1 5.3 8.7 4.9 8.7 4.4C8.7 3.9 9.1 3.5 9.6 3.5Z"
            fill="currentColor"
          />
          <path
            d="M12.1 22C16.6 22 16.2 20.1 16.2 20.1V18H11.9V17.2H18.2C18.2 17.2 21 17.5 21 13C21 8.5 18.6 8.7 18.6 8.7H17V10.9C17 10.9 17.1 13.4 14.5 13.4H10.3C10.3 13.4 7.9 13.4 7.9 15.7V19.6C7.9 19.6 7.5 22 12.1 22ZM14.4 20.5C13.9 20.5 13.5 20.1 13.5 19.6C13.5 19.1 13.9 18.7 14.4 18.7C14.9 18.7 15.3 19.1 15.3 19.6C15.3 20.1 14.9 20.5 14.4 20.5Z"
            fill="currentColor"
            opacity="0.82"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor" opacity="0.16" />
          <path
            d="M10.5 10.5V16.2C10.5 17.5 9.7 18.2 8.4 18.2C7.4 18.2 6.7 17.8 6.3 17.1L7.6 16.2C7.8 16.6 8.1 16.8 8.4 16.8C8.8 16.8 9 16.5 9 16V10.5H10.5ZM15.1 18.2C13.6 18.2 12.6 17.6 12.1 16.6L13.4 15.8C13.8 16.4 14.3 16.8 15.1 16.8C15.8 16.8 16.2 16.5 16.2 16C16.2 15.4 15.7 15.2 14.8 14.8L14.3 14.6C13.1 14.1 12.4 13.5 12.4 12.2C12.4 11 13.4 10.2 14.9 10.2C16 10.2 16.8 10.6 17.4 11.5L16.1 12.3C15.8 11.8 15.4 11.6 14.9 11.6C14.3 11.6 14 11.9 14 12.3C14 12.8 14.4 13 15.2 13.3L15.7 13.5C17.1 14.1 17.8 14.7 17.8 16C17.8 17.4 16.7 18.2 15.1 18.2Z"
            fill="currentColor"
          />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor" opacity="0.16" />
          <path
            d="M6.2 10.6H11.8V12H9.8V18H8.2V12H6.2V10.6ZM15.4 18.2C14 18.2 12.9 17.6 12.4 16.6L13.7 15.8C14.1 16.4 14.6 16.8 15.4 16.8C16.1 16.8 16.5 16.5 16.5 16C16.5 15.4 16 15.2 15.1 14.8L14.6 14.6C13.4 14.1 12.7 13.5 12.7 12.2C12.7 11 13.7 10.2 15.2 10.2C16.3 10.2 17.1 10.6 17.7 11.5L16.4 12.3C16.1 11.8 15.7 11.6 15.2 11.6C14.6 11.6 14.3 11.9 14.3 12.3C14.3 12.8 14.7 13 15.5 13.3L16 13.5C17.4 14.1 18.1 14.7 18.1 16C18.1 17.4 17 18.2 15.4 18.2Z"
            fill="currentColor"
          />
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6.2C9.3 6.2 7.6 7.5 7 10.2C8 8.9 9.1 8.4 10.4 8.7C11.2 8.9 11.7 9.5 12.3 10.1C13.3 11.1 14.4 12.2 16.8 12.2C19.5 12.2 21.2 10.9 21.8 8.2C20.8 9.5 19.7 10 18.4 9.7C17.6 9.5 17.1 8.9 16.5 8.3C15.5 7.3 14.4 6.2 12 6.2ZM7.2 12.2C4.5 12.2 2.8 13.5 2.2 16.2C3.2 14.9 4.3 14.4 5.6 14.7C6.4 14.9 6.9 15.5 7.5 16.1C8.5 17.1 9.6 18.2 12 18.2C14.7 18.2 16.4 16.9 17 14.2C16 15.5 14.9 16 13.6 15.7C12.8 15.5 12.3 14.9 11.7 14.3C10.7 13.3 9.6 12.2 7.2 12.2Z"
            fill="currentColor"
          />
        </svg>
      );

    case "java":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12.5 3C12.5 5 10.2 6 10.2 8C10.2 9.2 11 10 11.7 10.6M15.3 4.2C15.3 5.8 13.6 6.6 13.6 8.2C13.6 9.1 14.2 9.8 14.8 10.3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M6 12.5H16.5V15.5C16.5 17.7 14.7 19.5 12.5 19.5H10C7.8 19.5 6 17.7 6 15.5V12.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M16.5 13.5H18C19.1 13.5 20 14.4 20 15.5C20 16.6 19.1 17.5 18 17.5H16.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M5 21.5H17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "c":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon
            points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M15.2 9.4C14.4 8.5 13.3 8 12 8C9.8 8 8 9.8 8 12C8 14.2 9.8 16 12 16C13.3 16 14.4 15.5 15.2 14.6"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case "html":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 3.5L5.5 18.8L12 20.8L18.5 18.8L20 3.5H4Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8.5H15.5M8.8 12.2H15.1L14.6 15.8L12 16.6L9.4 15.8L9.2 14.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "css":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 3.5L5.5 18.8L12 20.8L18.5 18.8L20 3.5H4Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8.2 8.5H15.8L12 11.8H15.3L14.7 15.8L12 16.6L9.3 15.8L9.1 14"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "sql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4.5 6V12C4.5 13.7 7.9 15 12 15C16.1 15 19.5 13.7 19.5 12V6" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4.5 12V18C4.5 19.7 7.9 21 12 21C16.1 21 19.5 19.7 19.5 18V12" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 16V8L16.8 18.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8V13" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M13 6.2L7.8 13H12L11 17.8L16.2 11H12L13 6.2Z" fill="currentColor" />
        </svg>
      );

    case "electron":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(30 12 12)" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(-30 12 12)" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="19.5" cy="7.8" r="1.5" fill="currentColor" />
          <circle cx="4.5" cy="16.2" r="1.5" fill="currentColor" />
        </svg>
      );

    case "pandas":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="3" width="2.8" height="7" rx="1" fill="currentColor" />
          <rect x="6" y="12" width="2.8" height="2.6" rx="1" fill="currentColor" opacity="0.55" />
          <rect x="6" y="16.4" width="2.8" height="4.6" rx="1" fill="currentColor" />
          <rect x="11" y="6" width="2.8" height="12" rx="1" fill="currentColor" />
          <rect x="16" y="3" width="2.8" height="4.6" rx="1" fill="currentColor" />
          <rect x="16" y="9.4" width="2.8" height="2.6" rx="1" fill="currentColor" opacity="0.55" />
          <rect x="16" y="14" width="2.8" height="7" rx="1" fill="currentColor" />
        </svg>
      );

    case "scikitlearn":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="8" cy="15" r="4.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="15.5" cy="9" r="5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="15.5" cy="9" r="1.6" fill="currentColor" />
          <circle cx="8" cy="15" r="1.4" fill="currentColor" />
        </svg>
      );

    case "opencv":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 4.5A3.5 3.5 0 1 1 9.1 9.9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M6.8 14A3.5 3.5 0 1 1 10.3 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M17.2 14A3.5 3.5 0 1 0 13.7 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="7" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="7" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M7 8.2V15.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M17 12.2C17 15 14.5 16 11.5 16H9.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}
