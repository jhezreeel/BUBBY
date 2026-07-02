import { useEffect, useState } from "react";
import "./App.css";
import confetti from "canvas-confetti";

const reasons = [
  "You always ask if I've eaten.",
  "You remind me to check my sugar.",
  "Your little baby snores are honestly so cute.",
  "I admire how you keep going even when you’re tired.",
  "You care so deeply, even when life feels heavy.",
  "You somehow make my days lighter.",
];

const openWhenCards = [
  "You feel tired from everything",
  "You need a gentle reminder",
  "You feel overwhelmed",
  "You miss me a little",
  "You need courage for a new day",
  "You just want something cute from me",
];

const coupons = [
  "One long hug when we finally meet",
  "A food date soon",
  "A rant session with no judgment",
  "A soft reassurance message anytime",
  "One handwritten-style love letter",
  "A full baby treatment day soon",
];

function App() {
  const targetDate = new Date("2026-07-03T00:00:00+08:00");

  const [isUnlocked, setIsUnlocked] = useState(new Date() >= targetDate);
  const [timeLeft, setTimeLeft] = useState("");
  const [showAchievement, setShowAchievement] = useState(false);

  const birthdayConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { x: 0.2, y: 0.6 },
    });

    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { x: 0.5, y: 0.55 },
      });
    }, 250);

    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { x: 0.8, y: 0.6 },
      });
    }, 500);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference <= 0) {
        setIsUnlocked(true);
        setTimeLeft("");
        birthdayConfetti();
        clearInterval(timer);
        return;
      }

      const hours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft(
        `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
          2,
          "0"
        )}:${String(seconds).padStart(2, "0")}`
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const openAchievement = () => {
    setShowAchievement(true);
    birthdayConfetti();
  };

  const openGift = () => {
    birthdayConfetti();

    document.getElementById("letter")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (!isUnlocked) {
    return (
      <div className="lock-screen">
        <div className="lock-card">
          <div className="lock-gift">💗</div>

          <p className="section-label">For Eliza</p>

          <h1>Hey, Bubby.</h1>

          <p className="lock-text">
            Your birthday hasn&apos;t started yet.
            <br />
            But I wanted to be here before anyone else.
            <br />
            So let&apos;s wait together.
          </p>

          <div className="countdown">{timeLeft}</div>

          <p className="lock-note">
            This little surprise opens exactly at 12:00 AM. ❤️
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell app-enter">
      <div className="bloom bloom-1"></div>
      <div className="bloom bloom-2"></div>
      <div className="bloom bloom-3"></div>

      <main className="page">
        <section className="hero glass-card">
          <span className="hero-chip">For Eliza | My Bubby</span>
          <p className="eyebrow">
            A soft birthday surprise for my beautiful Bubby
          </p>

          <h1>Happy Birthday, Bubby!</h1>

          <p className="hero-copy">
            Made with love for my favorite future nurse. Thank you for always
            asking if I&apos;ve eaten and checking on my sugar, even after your
            longest hospital days.
          </p>

          <div className="hero-actions">
            <button className="primary-btn" onClick={openGift}>
              Open Your Gift
            </button>

            <a className="secondary-link" href="#letter">
              Read the letter
            </a>
          </div>

          <div className="hero-floating">
            <span className="floating-heart">💗</span>
            <span className="floating-heart heart-small">💖</span>
            <span className="floating-heart heart-mini">💕</span>
          </div>
        </section>

        <section id="letter" className="glass-card letter-section">
          <div className="section-label">Heartfelt Letter</div>
          <h2>Dear Eliza,</h2>

          <p>Happy birthday, Bubby.</p>

          <p>
            I know this isn&apos;t the birthday I wanted to celebrate with you.
            I wish I could&apos;ve been there in person, but until that day
            comes, I hope this little website makes you smile.
          </p>

          <p>
            Thank you for always asking if I&apos;ve eaten. Thank you for
            checking on my sugar even after spending the whole day in the
            hospital. I don&apos;t think you realize how loved that makes me
            feel.
          </p>

          <p>
            I hope today, kahit isang araw lang, ikaw naman ang maalagaan. Happy
            birthday, my favorite future nurse. ❤️
          </p>
        </section>

        <section className="glass-card section reasons-section">
          <div className="section-label">Reasons I Love You</div>
          <h2>Little things I love about you</h2>

          <div className="grid cards-grid">
            {reasons.map((reason) => (
              <article className="reason-card" key={reason}>
                <div className="card-icon">✨</div>
                <p>{reason}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="glass-card section envelope-section">
          <div className="section-label">Open When</div>
          <h2>Little notes for every moment</h2>

          <div className="grid envelope-grid">
            {openWhenCards.map((text) => (
              <article className="envelope-card" key={text}>
                <div className="envelope-fold"></div>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="glass-card section coupons-section">
          <div className="section-label">Love Coupons</div>
          <h2>Promises made with love</h2>

          <div className="grid coupon-grid">
            {coupons.map((coupon) => (
              <article className="coupon-card" key={coupon}>
                <span>🎟️</span>
                <p>{coupon}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="final-card">
          <div className="final-content">
            <div className="section-label">A final promise</div>
            <h2>One promise, always.</h2>

            <p>
              I can&apos;t promise everything will always be easy, but I promise
              to keep choosing you softly, to be patient with you, and to make
              you feel safe with me.
            </p>

            <p className="final-note">
              Happy birthday, Eliza. I love you so much.
            </p>

            <button className="secret-btn" onClick={openAchievement}>
              psst... don&apos;t click this if you don&apos;t want a secret
              message hehe.
            </button>
          </div>
        </section>
      </main>

      {showAchievement && (
        <div
          className="achievement-overlay"
          onClick={() => setShowAchievement(false)}
        >
          <div className="floating-bg">
            <span>💗</span>
            <span>💕</span>
            <span>💖</span>
            <span>❤️</span>
            <span>💗</span>
          </div>

          <div
            className="achievement-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="achievement-close"
              onClick={() => setShowAchievement(false)}
            >
              ×
            </button>

            <div className="achievement-hearts">
              <span>💗</span>
              <span>💖</span>
              <span>💕</span>
            </div>

            <div className="achievement-icon">🏆</div>
            <p className="achievement-label">Achievement Unlocked</p>
            <h2>World&apos;s Cutest Future Nurse</h2>
            <p className="achievement-points">+100 Happiness</p>

            <p className="achievement-message">
              Thank you for always asking if I&apos;ve eaten and checking on my
              sugar, even after spending the whole day taking care of other
              people.
            </p>

            <div className="achievement-footer">Made with love by Jeysi ❤️</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;