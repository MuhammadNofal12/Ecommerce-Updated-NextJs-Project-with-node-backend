"use client";

import "./Auth.css";
import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <section className="auth-section">
      <div className="container container-240">
        <div className="auth-wrapper">
          {/* Left Side */}
          <div className="auth-left">
            <div className="auth-content">
              <span className="auth-badge">Welcome Back</span>

              <h1>{title}</h1>

              <p>{subtitle}</p>

              <Image
                src="/images/auth/login_banner.png"
                alt="Authentication"
                width={500}
                height={500}
                className="auth-image"
                priority
              />
            </div>
          </div>

          {/* Right Side */}
          <div className="auth-right">
            <div className="auth-card">
              {children}

              <div className="auth-footer">
                <p>
                  Do not have an account?
                  <Link href="/signup">Create Account</Link>
                </p>

                <Link href="/forgot-password" className="forgot-link">
                  Forgot Password?
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
