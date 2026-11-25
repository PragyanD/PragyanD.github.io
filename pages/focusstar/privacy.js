import Head from "next/head";

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy Policy — FocusStar</title>
        <meta name="description" content="FocusStar Privacy Policy" />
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
        <h1 style={{ fontSize: 28, marginBottom: 8 }}>Privacy Policy — FocusStar</h1>
        <p style={{ color: "#888", marginBottom: 32 }}>Last updated: November 25, 2026</p>

        <Section title="Summary">
          <ul>
            <li>Your tasks, habits, moods and progress are stored on your device. No accounts, no sign-up, no cloud sync.</li>
            <li>AI features are optional and off until you allow them. When you use one, what you type or record is sent to OpenAI through a FocusStar server.</li>
            <li>Your health, mood, habit and calendar data are not sent to OpenAI.</li>
            <li>No ads. No tracking. No analytics.</li>
          </ul>
        </Section>

        <Section title="Data Storage">
          <p>All task, habit, mood, focus session, and gamification data is stored locally on your device using Apple&apos;s SwiftData framework. There is no user account system and no cloud sync. The App sends data to a server operated by the Developer only for the AI features described below.</p>
          <p>If you use widgets, task and habit data is shared between the main app and widget extension via a local App Group container on your device. This data never leaves your device.</p>
        </Section>

        <Section title="AI Features">
          <p>The App has four optional AI features: organizing a brain dump into tasks, breaking a task into steps, estimating how long a task will take, and turning a voice recording into text. They are off until you allow them. The first time you use one, the App shows what will be sent and asks for your permission, and you can turn AI features off again at any time in Settings.</p>
          <p>When you use an AI feature, the App sends:</p>
          <ul>
            <li>the text of a brain dump you ask AI to organize;</li>
            <li>the title of a task you ask AI to break down or estimate;</li>
            <li>your voice recording, when you use voice input;</li>
            <li>random IDs for this device and your subscription, used to apply the daily AI limit;</li>
            <li>a token from Apple that shows the request comes from a genuine copy of FocusStar.</li>
          </ul>
          <p>Your health, mood, habit and calendar data are not sent to OpenAI.</p>
          <p>Requests go to a server operated by the Developer, which forwards your text or recording to OpenAI (USA) for processing. This is a cross-border transfer of data. OpenAI processes what it receives under its own terms; see <a href="https://platform.openai.com/docs/guides/your-data" style={{ color: "#6cb4ff" }}>how OpenAI handles API data</a>.</p>
          <p>Everything else in the App works without AI. The App sends nothing to OpenAI while AI features are off.</p>
          <p>If you encounter objectionable or inappropriate AI-generated content, please report it to <a href="mailto:pragyan0506@gmail.com" style={{ color: "#6cb4ff" }}>pragyan0506@gmail.com</a>.</p>
        </Section>

        <Section title="HealthKit Data (Sensitive Personal Data)">
          <p>If you grant permission, the App reads the following HealthKit data types: sleep analysis, exercise minutes, and heart rate variability (HRV). Under the Information Technology (SPDI) Rules, 2011, health data is classified as Sensitive Personal Data or Information.</p>
          <p>This data is used solely to display wellness context within the App to help you understand how physical health relates to your productivity. HealthKit data is never transmitted externally, never sent to AI services, never shared with third parties, never stored in iCloud, and never used for advertising, data mining, or analytics. You can revoke HealthKit access and withdraw consent at any time in iOS Settings.</p>
        </Section>

        <Section title="Calendar Data">
          <p>If you grant permission, the App reads your calendar events to show them alongside your plan. If you turn on &ldquo;Sync time blocks to Calendar&rdquo; in Settings, the App also adds the time blocks you plan to your calendar and updates or removes those events when you change the blocks. If you choose &ldquo;Block on calendar&rdquo; when starting a focus session, it adds an event for that session. The App does not change events it did not create. Calendar data is not sent to the Developer or to OpenAI.</p>
        </Section>

        <Section title="Subscriptions">
          <p>FocusStar+ is an optional subscription bought through Apple&apos;s App Store. The App uses RevenueCat to check whether a subscription is active, using a random, anonymous ID for your installation. No name or email address is shared with RevenueCat. See <a href="https://www.revenuecat.com/privacy" style={{ color: "#6cb4ff" }}>RevenueCat&apos;s privacy policy</a>.</p>
        </Section>

        <Section title="Data Collection Summary">
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 16 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #333" }}>
                <th style={{ textAlign: "left", padding: 8 }}>Data Type</th>
                <th style={{ textAlign: "left", padding: 8 }}>Collected?</th>
                <th style={{ textAlign: "left", padding: 8 }}>Shared?</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Tasks, habits, moods", "Stored locally", "No"],
                ["Brain dump text, task titles, voice recordings (only when you use an AI feature)", "Sent through the FocusStar server", "OpenAI"],
                ["Random device and subscription IDs, Apple device-check token (with each AI request)", "Sent to the FocusStar server", "See “AI Features”"],
                ["HealthKit data", "Read locally", "No"],
                ["Calendar events", "Read locally; written when calendar sync is on", "No"],
                ["Subscription status", "Via RevenueCat", "Anonymous ID only"],
                ["Usage analytics", "No", "No"],
                ["Advertising data", "No", "No"],
                ["Location data", "No", "No"],
              ].map(([type, collected, shared], i) => (
                <tr key={i} style={{ borderBottom: "1px solid #222" }}>
                  <td style={{ padding: 8 }}>{type}</td>
                  <td style={{ padding: 8 }}>{collected}</td>
                  <td style={{ padding: 8 }}>{shared}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        <Section title="Data Retention and Deletion">
          <p>Data on your device stays there until you delete it. You can delete it at any time by deleting the App, or with Reset All Data or Delete Account in Settings. These do not remove the random device ID used for the daily AI limit, your anonymous subscription ID, or events the App added to your calendar. To ask about, or request deletion of, anything linked to your device or subscription ID, email <a href="mailto:pragyan0506@gmail.com" style={{ color: "#6cb4ff" }}>pragyan0506@gmail.com</a>.</p>
        </Section>

        <Section title="Your Privacy Rights">
          <p>Almost everything FocusStar uses is on your device and under your control. HealthKit data is read locally and never transmitted. For data handled by the FocusStar server, RevenueCat or OpenAI when you use AI features or a subscription, contact the Developer for help with access, correction or deletion requests.</p>
          <p>You have the right to withdraw consent for any data processing at any time. For HealthKit and calendar data, revoke access in iOS Settings. For AI features, turn them off in the App&apos;s Settings.</p>
          <p>This applies regardless of your jurisdiction, including under the Digital Personal Data Protection Act, 2023 (India), the IT (SPDI) Rules, 2011 (India), the GDPR (EU), and the CCPA (California).</p>
        </Section>

        <Section title="Tracking">
          <p>FocusStar does not use Apple&apos;s AppTrackingTransparency framework because no cross-app or cross-site tracking occurs. The App contains no advertising SDKs, analytics trackers, or fingerprinting.</p>
        </Section>

        <Section title="Children's Privacy">
          <p>The App is intended for users aged 13 and above. The App does not knowingly collect or transmit data from children under 13.</p>
        </Section>

        <Section title="Changes to This Policy">
          <p>If this policy changes, the updated version will be posted at this URL with a new &ldquo;last updated&rdquo; date.</p>
        </Section>

        <Section title="Grievance Officer">
          <p>In accordance with the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, the Grievance Officer is:</p>
          <p>Name: Pragyan Das</p>
          <p>Email: <a href="mailto:pragyan0506@gmail.com" style={{ color: "#6cb4ff" }}>pragyan0506@gmail.com</a></p>
          <p>Complaints will be acknowledged within 48 hours and resolved within one month of receipt.</p>
        </Section>

        <Section title="Contact">
          <p>Email: <a href="mailto:pragyan0506@gmail.com" style={{ color: "#6cb4ff" }}>pragyan0506@gmail.com</a></p>
        </Section>

        <Section title="Applicable Law">
          <p>This Privacy Policy is published in compliance with the Information Technology Act, 2000 (Section 43A), the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and the Digital Personal Data Protection Act, 2023 (to the extent notified and in force).</p>
        </Section>

        <p style={{ color: "#555", marginTop: 40, fontSize: 14 }}>FocusStar is built and maintained by Pragyan Das as an independent developer.</p>
      </div>
    </>
  );
}

function Section({ title, children }) {
  return (
    <section style={{ marginBottom: 32 }}>
      <h2 style={{ fontSize: 20, marginBottom: 12, color: "#fff" }}>{title}</h2>
      <div style={{ lineHeight: 1.7, color: "#ccc" }}>{children}</div>
    </section>
  );
}
