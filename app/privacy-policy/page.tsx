import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sections = [
  {
    title: "What Information We Collect",
    content: null,
    subsections: [
      {
        title: "Personal Information You Provide",
        items: [
          "Full name",
          "Email address",
          "Phone number (including mobile phone number for SMS)",
          "Business name and company information",
          "Mailing address",
          "Any other information you voluntarily submit through our forms",
        ],
      },
      {
        title: "Automatically Collected Information",
        items: [
          "IP address and device identifiers",
          "Browser type and version",
          "Operating system",
          "Pages visited and time spent on pages",
          "Referring website addresses",
          "Click patterns and navigation data",
        ],
      },
    ],
  },
  {
    title: "How We Use Your Information",
    items: [
      "To provide, operate, and maintain our AI automation services",
      "To communicate with you regarding appointments, service updates, and requested information via email, phone, or SMS text messages",
      "To respond to your inquiries and provide customer support",
      "To send appointment reminders and service notifications",
      "To process transactions and send related information",
      "To improve our website, services, and user experience",
      "To send administrative information, updates to our terms and policies",
      "To comply with legal obligations and enforce our terms",
      "To protect against fraudulent, unauthorized, or illegal activity",
    ],
  },
  {
    title: "SMS Opt-In and Text Messaging Terms",
    body: "By providing your mobile phone number and checking the SMS consent box on our contact form, you expressly consent to receive SMS text messages from KYR Scaling LLC.",
    subsections: [
      {
        title: "Message Frequency",
        body: "Message frequency varies based on your interactions with our services, appointment schedule, and promotional campaigns. Recurring messages may include updates, notifications, and offers.",
      },
      {
        title: "Message and Data Rates",
        body: "Msg & data rates may apply. Please consult your mobile carrier's pricing plan for details on charges for SMS messages.",
      },
      {
        title: "How to Opt-Out of SMS",
        body: "You can opt out of receiving SMS messages at any time by replying STOP to any message you receive from us. After opting out, you will receive a single confirmation message and will no longer receive SMS communications unless you opt in again.",
      },
      {
        title: "How to Get Help",
        body: "Reply HELP to any SMS message for assistance, or contact us at support@kyrscaling.com.",
      },
    ],
  },
  {
    title: "Mobile Information Sharing Statement",
    body: "KYR Scaling LLC does not sell, rent, lease, or share your mobile phone number or SMS consent data with any third parties for marketing or promotional purposes. Your mobile phone number and SMS consent information may only be shared with SMS gateway service providers who help us deliver text messages (under strict confidentiality agreements), or as required by law.",
  },
  {
    title: "Cookie and Tracking Practices",
    body: "KYR Scaling LLC uses cookies and similar tracking technologies to remember your preferences and settings, understand how you interact with our website, analyze traffic and usage patterns, and improve functionality.",
    subsections: [
      { title: "Essential Cookies", body: "Required for basic website functionality." },
      { title: "Analytics Cookies", body: "Help us understand how visitors use our site (Google Analytics)." },
      { title: "Preference Cookies", body: "Remember your settings and preferences. You can control cookies through your browser settings." },
    ],
  },
  {
    title: "Data Security and Handling",
    items: [
      "SSL/TLS encryption for all data transmitted to and from our website",
      "Secure storage systems with access controls and authentication",
      "Regular security assessments and vulnerability testing",
      "Employee training on data protection and privacy practices",
      "Limited access to personal information on a need-to-know basis",
      "Data backup and recovery procedures",
    ],
    body: "While we strive to protect your personal information, no method of transmission over the Internet or electronic storage is 100% secure.",
  },
  {
    title: "Your Rights Regarding Your Information",
    subsections: [
      { title: "Right to Access", body: "You may request a copy of the personal information we hold about you." },
      { title: "Right to Correction", body: "You may request that we correct any inaccurate or incomplete personal information." },
      { title: "Right to Deletion", body: "You may request that we delete your personal information, subject to certain legal exceptions." },
      { title: "Right to Opt-Out", body: "You may opt out of receiving marketing communications or SMS messages at any time." },
      { title: "Right to Data Portability", body: "You may request a copy of your data in a portable, machine-readable format." },
    ],
    body: "To exercise any of these rights, please contact us at support@kyrscaling.com.",
  },
  {
    title: "Children's Privacy",
    body: "Our services are intended for users who are at least 18 years of age. KYR Scaling LLC does not knowingly collect personal information from children under 18. If you believe we have collected information from a child under 18, please contact us immediately at support@kyrscaling.com so we can delete such information.",
  },
  {
    title: "Changes to This Privacy Policy",
    body: "KYR Scaling LLC may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated 'Last updated' date. Your continued use of our services after any modifications constitutes your acceptance of the updated Privacy Policy.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "Inter, sans-serif" }}>
      <Navbar />
      <div className="pt-32 pb-20 max-w-3xl mx-auto px-8">
        <div className="mb-10">
          <div className="text-[11px] font-bold text-blue-600 uppercase tracking-widest mb-3">Legal</div>
          <h1 className="text-[40px] font-bold text-gray-900 tracking-tight mb-2">Privacy Policy</h1>
          <p className="text-[13px] text-gray-400">Last updated: February 16, 2026</p>
        </div>

        <div className="prose max-w-none">
          <p className="text-[15px] text-gray-600 leading-relaxed mb-10">
            KYR Scaling LLC (&ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information.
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
              {"subsections" in section && section.subsections && (section.subsections as Array<{title: string; body?: string; items?: string[]}>).map((sub) => (
                <div key={sub.title} className="ml-4 mb-4">
                  <h3 className="text-[15px] font-semibold text-gray-800 mb-2">{sub.title}</h3>
                  {sub.body && <p className="text-[14px] text-gray-600 leading-relaxed">{sub.body}</p>}
                  {sub.items && (
                    <ul className="space-y-1.5 mt-2">
                      {sub.items.map((item: string) => (
                        <li key={item} className="flex items-start gap-2.5 text-[14px] text-gray-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          ))}

          <div className="mt-12 p-6 rounded-2xl border border-gray-100 bg-gray-50">
            <h2 className="text-[18px] font-bold text-gray-900 mb-3">Contact Information</h2>
            <p className="text-[14px] text-gray-600 leading-relaxed">
              If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="mt-3 text-[14px] text-gray-700 space-y-1">
              <div className="font-semibold">KYR Scaling LLC</div>
              <div>8951 Cypress Waters Boulevard, Suite 160</div>
              <div>Dallas, TX 75019</div>
              <div>Email: <a href="mailto:support@kyrscaling.com" className="text-blue-600">support@kyrscaling.com</a></div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
