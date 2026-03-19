import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sections = [
  {
    title: "Services Overview",
    items: [
      "AI receptionist and virtual assistant solutions",
      "Appointment scheduling and management automation",
      "Customer communication automation via SMS text messages and email",
      "Lead qualification and follow-up automation",
      "Website development and optimization",
      "Email marketing campaign management",
      "Business process automation",
    ],
  },
  {
    title: "SMS Text Messaging Terms",
    subsections: [
      { title: "Message Frequency Disclosure", body: "Message frequency varies. Recurring messages may include updates, notifications, and offers. The number of SMS messages you receive depends on your interactions with our services, appointment schedule, and promotional campaigns." },
      { title: "Message and Data Rates Disclosure", body: "Msg & data rates may apply. Standard messaging rates from your mobile carrier apply to SMS messages sent and received. Please contact your carrier for details." },
      { title: "Opt-Out Instructions", body: "You can stop receiving SMS messages at any time by replying STOP to any message. After opting out, you will receive one final confirmation message and will not receive further SMS messages unless you opt in again." },
      { title: "Help Instructions", body: "For assistance with SMS messages, reply HELP to any message or contact our support team at support@kyrscaling.com." },
      { title: "Carrier Liability Disclaimer", body: "Carriers are not liable for delayed or undelivered messages. Message delivery is subject to effective transmission from your mobile network provider. KYR Scaling LLC and mobile carriers are not responsible for delayed, undelivered, or misdirected messages due to network issues or other factors outside our control." },
      { title: "Age Restriction (18+)", body: "You must be at least 18 years of age to use our SMS services. By opting in to receive SMS messages from KYR Scaling LLC, you confirm that you are 18 years of age or older." },
    ],
  },
  {
    title: "User Responsibilities",
    body: "By using our services, you agree to:",
    items: [
      "Provide accurate, current, and complete information",
      "Maintain the security and confidentiality of your account",
      "Use our services only for lawful purposes",
      "Not interfere with or disrupt our services or systems",
      "Comply with all applicable laws and regulations",
      "Not use our services to send spam or unsolicited messages",
    ],
  },
  {
    title: "Intellectual Property",
    body: "All content, features, and functionality of our website and services — including text, graphics, logos, icons, images, and software — are the exclusive property of KYR Scaling LLC and are protected by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, modify, or create derivative works without our prior written consent.",
  },
  {
    title: "Limitation of Liability",
    body: "TO THE MAXIMUM EXTENT PERMITTED BY LAW, KYR SCALING LLC SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, REVENUE, BUSINESS OPPORTUNITIES, DATA, BUSINESS INTERRUPTION, OR DAMAGES RESULTING FROM DELAYED OR UNDELIVERED SMS MESSAGES. IN NO EVENT SHALL OUR TOTAL LIABILITY EXCEED THE AMOUNT PAID BY YOU TO KYR SCALING LLC IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.",
  },
  {
    title: "Disclaimer of Warranties",
    body: `OUR SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. KYR SCALING LLC DOES NOT WARRANT THAT SERVICES WILL BE UNINTERRUPTED, ERROR-FREE, OR SECURE.`,
  },
  {
    title: "Indemnification",
    body: "You agree to indemnify, defend, and hold harmless KYR Scaling LLC and its officers, directors, employees, and agents from any claims, liabilities, damages, losses, or expenses arising out of your use of our services, your violation of these Terms, or your violation of any third-party rights.",
  },
  {
    title: "Termination",
    body: "KYR Scaling LLC reserves the right to suspend or terminate your access to our services at any time, with or without cause, and with or without notice. You may terminate your use of our services at any time by discontinuing use and contacting us to close your account.",
  },
  {
    title: "Governing Law",
    body: "These Terms shall be governed by and construed in accordance with the laws of the State of Texas, without regard to conflict of law provisions. Any disputes arising under these Terms shall be resolved in the state or federal courts located in Dallas County, Texas.",
  },
  {
    title: "Modifications to Terms",
    body: "KYR Scaling LLC reserves the right to modify these Terms at any time. Changes will be posted on this page with an updated 'Last updated' date. Your continued use of our services after modifications constitutes acceptance of the revised Terms.",
  },
  {
    title: "Severability",
    body: "If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary, and the remaining provisions shall remain in full force and effect.",
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "Inter, sans-serif" }}>
      <Navbar />
      <div className="pt-32 pb-20 max-w-3xl mx-auto px-8">
        <div className="mb-10">
          <div className="text-[11px] font-bold text-blue-600 uppercase tracking-widest mb-3">Legal</div>
          <h1 className="text-[40px] font-bold text-gray-900 tracking-tight mb-2">Terms of Service</h1>
          <p className="text-[13px] text-gray-400">Last updated: February 16, 2026</p>
        </div>

        <p className="text-[15px] text-gray-600 leading-relaxed mb-10">
          Welcome to KYR Scaling LLC. These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of our website, services, and SMS text messaging services. By using our services, you agree to these Terms.
        </p>

        {sections.map((section) => (
          <div key={section.title} className="mb-10">
            <h2 className="text-[22px] font-bold text-gray-900 mb-4 pb-3 border-b border-gray-100">{section.title}</h2>
            {"body" in section && section.body && (
              <p className="text-[14px] text-gray-600 leading-relaxed mb-4">{section.body}</p>
            )}
            {"items" in section && section.items && (
              <ul className="space-y-2 mb-4">
                {(section.items as string[]).map((item: string) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {"subsections" in section && section.subsections && (section.subsections as Array<{title: string; body: string}>).map((sub) => (
              <div key={sub.title} className="ml-4 mb-4">
                <h3 className="text-[15px] font-semibold text-gray-800 mb-1.5">{sub.title}</h3>
                <p className="text-[14px] text-gray-600 leading-relaxed">{sub.body}</p>
              </div>
            ))}
          </div>
        ))}

        <div className="mt-12 p-6 rounded-2xl border border-gray-100 bg-gray-50">
          <h2 className="text-[18px] font-bold text-gray-900 mb-3">Contact Information</h2>
          <div className="text-[14px] text-gray-700 space-y-1">
            <div className="font-semibold">KYR Scaling LLC</div>
            <div>8951 Cypress Waters Boulevard, Suite 160</div>
            <div>Dallas, TX 75019</div>
            <div>Email: <a href="mailto:support@kyrscaling.com" className="text-blue-600">support@kyrscaling.com</a></div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
