import Head from "next/head";
import Link from "next/link";

export default function Support() {
  return (
    <>
      <Head>
        <title>Support — FocusStar</title>
        <meta name="description" content="FocusStar Support" />
        <link rel="icon" href="/focusstar-favicon.png" type="image/png" />
      </Head>
      <style jsx global>{`
        html, body, #__next {
          overflow: auto !important;
          height: auto !important;
          width: auto !important;
          user-select: text !important;
          -webkit-user-select: text !important;
        }
      `}</style>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "40px 20px", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", color: "#e0e0e0", backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
        <h1 style={{ fontSize: 28, marginBottom: 8 }}>FocusStar Support</h1>
        <p style={{ color: "#888", marginBottom: 32 }}>Get help with FocusStar</p>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 20, marginBottom: 12, color: "#fff" }}>Contact</h2>
          <p style={{ lineHeight: 1.7, color: "#ccc" }}>
            For bugs, feature requests, or questions, email me directly:
          </p>
          <p style={{ marginTop: 12 }}>
            <a href="mailto:pragyan0506@gmail.com" style={{ color: "#6cb4ff", fontSize: 18 }}>pragyan0506@gmail.com</a>
          </p>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 20, marginBottom: 12, color: "#fff" }}>FAQ</h2>

          <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, color: "#fff", marginBottom: 4 }}>Where is my data stored?</h3>
            <p style={{ color: "#ccc", lineHeight: 1.7 }}>Your tasks, habits, moods and progress are stored on your device. There are no accounts and no cloud sync. FocusStar sends data off your phone in only two cases: what you give an AI feature (see below), and an anonymous check of your subscription status.</p>
          </div>

          <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, color: "#fff", marginBottom: 4 }}>How does Brain Dump work?</h3>
            <p style={{ color: "#ccc", lineHeight: 1.7 }}>Brain Dump sends the text you type, or your voice recording if you dictate, to OpenAI through FocusStar&apos;s server, which organizes it into tasks. AI features are off until you allow them, and your health, mood, habit and calendar data are not sent. The free plan includes 5 AI uses per day; FocusStar+ includes 100.</p>
          </div>

          <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, color: "#fff", marginBottom: 4 }}>What does FocusStar+ include?</h3>
            <p style={{ color: "#ccc", lineHeight: 1.7 }}>FocusStar+ raises the AI limit to 100 uses per day and adds constellation sky customization, energy patterns over time, sharing your star map as an image, and unlimited routines. Tasks, habits, the focus timer and the constellation are free.</p>
          </div>

          <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, color: "#fff", marginBottom: 4 }}>How do I cancel FocusStar+?</h3>
            <p style={{ color: "#ccc", lineHeight: 1.7 }}>Open the Settings app on your iPhone, tap your name at the top, then tap Subscriptions. Find FocusStar and tap Cancel Subscription. You can also manage your subscription directly at <a href="https://apps.apple.com/account/subscriptions" style={{ color: "#6cb4ff" }}>Apple Subscription Management</a>. If you cancel, you keep FocusStar+ features until the end of your current billing period.</p>
          </div>

          <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, color: "#fff", marginBottom: 4 }}>Can I export my data?</h3>
            <p style={{ color: "#ccc", lineHeight: 1.7 }}>Yes. In Settings, choose Export All Data to save your tasks, habits, moods and other data as a JSON file.</p>
          </div>

          <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, color: "#fff", marginBottom: 4 }}>My streak paused — is that a bug?</h3>
            <p style={{ color: "#ccc", lineHeight: 1.7 }}>No! FocusStar uses forgiving streaks. If you miss one day, your streak pauses instead of resetting, and it continues when you come back. Missing two days in a row resets it.</p>
          </div>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 20, marginBottom: 12, color: "#fff" }}>Legal</h2>
          <p style={{ lineHeight: 1.7, color: "#ccc" }}>
            <Link href="/focusstar/privacy" style={{ color: "#6cb4ff" }}>Privacy Policy</Link>
            {" · "}
            <Link href="/focusstar/terms" style={{ color: "#6cb4ff" }}>Terms of Service</Link>
          </p>
        </section>

        <p style={{ color: "#555", marginTop: 40, fontSize: 14 }}>FocusStar is built and maintained by Pragyan Das. I typically respond to support emails within 48 hours.</p>
      </div>
    </>
  );
}
