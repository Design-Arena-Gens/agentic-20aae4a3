'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [showLogin, setShowLogin] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    setTimeout(() => {
      window.location.href = '/dashboard'
    }, 800)
  }

  return (
    <main className={styles.main}>
      <div className={styles.background}>
        <div className={styles.circle1}></div>
        <div className={styles.circle2}></div>
        <div className={styles.circle3}></div>
      </div>

      <nav className={styles.nav}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>◈</span>
          <span className={styles.logoText}>Nexus</span>
        </div>
        <div className={styles.navLinks}>
          <a href="#features" className={styles.navLink}>Features</a>
          <a href="#pricing" className={styles.navLink}>Pricing</a>
          <a href="#about" className={styles.navLink}>About</a>
          <div
            className={styles.loginButtonContainer}
            onMouseEnter={() => setShowLogin(true)}
            onMouseLeave={() => setShowLogin(false)}
          >
            <button className={styles.loginButton}>
              Login
              <span className={styles.loginArrow}>→</span>
            </button>

            {showLogin && (
              <div className={styles.loginPopup}>
                <div className={styles.loginPopupHeader}>
                  <h3>Welcome Back</h3>
                  <p>Sign in to your account</p>
                </div>
                <form onSubmit={handleLogin} className={styles.loginForm}>
                  <div className={styles.inputGroup}>
                    <input
                      type="email"
                      placeholder="Email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={styles.input}
                      required
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={styles.input}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className={styles.submitButton}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <span className={styles.spinner}></span>
                    ) : (
                      'Sign In'
                    )}
                  </button>
                  <div className={styles.loginFooter}>
                    <a href="#" className={styles.forgotPassword}>Forgot password?</a>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </nav>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <span className={styles.badgeDot}></span>
            Now in Public Beta
          </div>
          <h1 className={styles.heroTitle}>
            Transform Your Business
            <br />
            <span className={styles.gradient}>With Intelligence</span>
          </h1>
          <p className={styles.heroSubtitle}>
            The all-in-one platform that empowers teams to work smarter,
            <br />
            move faster, and achieve more. Join 10,000+ companies already scaling with Nexus.
          </p>
          <div className={styles.heroCta}>
            <button className={styles.primaryButton}>
              Start Free Trial
              <span className={styles.buttonShine}></span>
            </button>
            <button className={styles.secondaryButton}>
              <span className={styles.playIcon}>▶</span>
              Watch Demo
            </button>
          </div>
          <div className={styles.socialProof}>
            <div className={styles.avatars}>
              <div className={styles.avatar} style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}></div>
              <div className={styles.avatar} style={{background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}></div>
              <div className={styles.avatar} style={{background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}}></div>
              <div className={styles.avatar} style={{background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'}}></div>
            </div>
            <div className={styles.socialProofText}>
              <strong>2,547</strong> users signed up this week
            </div>
          </div>
        </div>

        <div className={styles.heroImage}>
          <div className={styles.mockup}>
            <div className={styles.mockupHeader}>
              <div className={styles.mockupDots}>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
            <div className={styles.mockupContent}>
              <div className={styles.mockupCard}>
                <div className={styles.cardHeader}></div>
                <div className={styles.cardBody}>
                  <div className={styles.cardLine}></div>
                  <div className={styles.cardLine}></div>
                  <div className={styles.cardLine} style={{width: '60%'}}></div>
                </div>
              </div>
              <div className={styles.mockupCard}>
                <div className={styles.cardHeader}></div>
                <div className={styles.cardBody}>
                  <div className={styles.cardLine}></div>
                  <div className={styles.cardLine} style={{width: '80%'}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.features} id="features">
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>⚡</div>
            <h3>Lightning Fast</h3>
            <p>Optimized performance that scales with your business needs</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🔒</div>
            <h3>Secure by Default</h3>
            <p>Enterprise-grade security with end-to-end encryption</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🎯</div>
            <h3>Intuitive Design</h3>
            <p>Beautiful interfaces that your team will love to use</p>
          </div>
        </div>
      </section>
    </main>
  )
}
