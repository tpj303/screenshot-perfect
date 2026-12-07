import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  AudioLines,
  Check,
  CheckCheck,
  Clock3,
  FileText,
  Languages,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/SiteHeader";
import { useAuthState } from "@/components/auth/AuthProvider";
import { pageMeta } from "@/lib/pageMeta";
import signal from "@/assets/signal.asset.json";
export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta(
      "Video Speed Reader — Turn video into words",
      "上傳影片，三分鐘內拿到逐字稿。Upload your video, get a clean transcript in three minutes.",
    ),
  }),
  component: Index,
});
const features = [
  {
    icon: FileText,
    title: "高準確度逐字稿",
    english: "High-accuracy transcripts",
    description: "由 OpenAI Whisper 驅動，精準辨識中英文。每一句話，都清楚留下。",
    detail: "Powered by OpenAI Whisper",
    detailIcon: Sparkles,
  },
  {
    icon: Zap,
    title: "三分鐘交付",
    english: "Three-minute turnaround",
    description: "背景處理，不用等待。逐字稿準備好時，我們會寄送電子郵件通知你。",
    detail: "Your time, given back",
    detailIcon: Clock3,
  },
  {
    icon: ShieldCheck,
    title: "可商用授權",
    english: "Commercial-use ready",
    description: "內容屬於你。部落格、課程筆記、知識庫，自由運用每一個字。",
    detail: "Your words. Your ownership.",
    detailIcon: CheckCheck,
  },
];
function Index() {
  const { user } = useAuthState();
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <img className="hero-art" src={signal.url} alt="" />
          <div className="animate-enter">
            <span className="eyebrow">
              <span className="status-dot" /> YOUR VIDEO. EVERY WORD.
            </span>
            <h1>
              <span>Video Speed</span>
              <span>
                Reader<span className="text-primary inline!">.</span>
              </span>
            </h1>
            <p className="hero-subtitle">上傳影片，三分鐘內拿到逐字稿。</p>
            <p className="hero-english">
              Upload your video, get a clean transcript in three minutes.
            </p>
            <div className="hero-actions">
              <Button size="lg" className="h-12 px-7 shadow-[var(--brand-shadow)]" asChild>
                <Link to={user ? "/app" : "/signup"}>
                  {user ? "Go to dashboard" : "Start creating / 開始使用"}
                  <ArrowRight />
                </Link>
              </Button>
            </div>
            <p className="hero-note">Less transcribing. More creating.</p>
            <div className="hero-meta">
              <span>
                <Languages />
                中文 & English
              </span>
              <span>
                <Check />
                Powered by Whisper
              </span>
              <span>
                <ShieldCheck />
                Yours to keep
              </span>
            </div>
          </div>
        </section>
        <section className="features">
          <p className="section-kicker">FROM FOOTAGE TO POSSIBILITIES</p>
          <div className="features-heading">
            <h2>好內容，不該困在影片裡。</h2>
            <p>For creators, educators, and curious minds.</p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-icon">
                  <feature.icon size={21} strokeWidth={1.6} />
                </div>
                <h3>{feature.title}</h3>
                <p className="feature-label">{feature.english}</p>
                <p className="feature-description">{feature.description}</p>
                <div className="feature-tag">
                  <feature.detailIcon />
                  {feature.detail}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <span className="footer-brand">
          <AudioLines />
          Video Speed Reader
        </span>
        <span>Made for the words worth keeping.</span>
        <span>© 2026 Video Speed Reader</span>
      </footer>
    </>
  );
}
