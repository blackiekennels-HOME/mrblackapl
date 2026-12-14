import { Link } from "wouter";
import { ShieldCheck, Heart, FileText, LockKeyhole, Mail, ExternalLink } from "lucide-react";

const privacySections = [
  {
    title: "1. Who we are",
    body: [
      "Mr. Black Animal Protection League (Mr. Black APL) is an animal-welfare initiative working to connect vulnerable animals with rescue support, foster care, responsible adopters, veterinary assistance and community partners across Kenya.",
      "For privacy enquiries, contact us at info@mrblackapl.co.ke or through our Contact page. This notice applies to information handled through our website and when you communicate with us about our work."
    ]
  },
  {
    title: "2. Personal information we may receive",
    body: [
      "Depending on how you interact with us, information may include your name, telephone number, email address, county or general location, and the contents of messages or enquiries you choose to send.",
      "If you apply to adopt, foster, surrender or rehome an animal, volunteer, coordinate a rescue or partner with us, the relevant application may ask for further information needed to assess the request. This can include household and accommodation details, experience with animals, availability, references and information relevant to an animal's welfare or safe placement.",
      "If you make a donation, payment details are handled through the payment provider's checkout. We may receive transaction information such as the amount, date, payment status and a transaction reference. We do not ask you to send full card details or payment passwords to us through messages.",
      "If you contact us with photographs, videos or reports, those materials may contain personal information about you or other people. Please only share information and images you are authorised to provide."
    ]
  },
  {
    title: "3. How we receive information",
    body: [
      "We may receive information when you complete an application or enquiry form, contact us by email, telephone or WhatsApp, interact with our social media channels, make a donation through an external payment page, or otherwise choose to communicate with Mr. Black APL.",
      "Some forms and services are hosted by third-party providers, including Google Forms and Paystack. When you use an external service, that provider may collect information directly from you under its own privacy notice and terms."
    ]
  },
  {
    title: "4. Why we use information",
    body: [
      "We use information for purposes connected with our animal-welfare work, including responding to enquiries and reports; assessing adoption, foster, surrender and rehoming requests; coordinating safe animal placements and welfare follow-up; arranging volunteer and partner support; communicating about donations and receipts; maintaining operational and safeguarding records; and meeting legal or regulatory obligations.",
      "We may also use contact details to send updates you have asked to receive. You can ask us to stop non-essential communications at any time. We do not make adoption decisions based on the size of a voluntary donation."
    ]
  },
  {
    title: "5. Lawful and fair handling",
    body: [
      "We aim to handle personal information lawfully, fairly and transparently, collect only information relevant to a stated purpose, keep it reasonably accurate and retain it only for as long as needed for that purpose or as required by law.",
      "Depending on the particular activity, processing may be based on your consent, steps you ask us to take before entering an agreement, the performance of an agreement, a legal obligation, protection of vital interests or another lawful basis permitted by Kenyan data protection law."
    ]
  },
  {
    title: "6. When information may be shared",
    body: [
      "Access to personal information is limited to people who reasonably need it to carry out the relevant task, such as authorised Mr. Black APL team members, adoption or foster coordinators, and volunteers assigned to support an enquiry or animal placement.",
      "Where necessary for an animal's welfare or the service you request, we may share relevant information with a prospective adopter, current guardian, foster caregiver, veterinary professional, transport provider, service provider or appropriate authority. We aim to share only what is reasonably necessary and to do so lawfully.",
      "We use external platforms and service providers for communications, forms, payments, website hosting and social media. Those providers may process information under their own terms and privacy practices. We do not sell personal information."
    ]
  },
  {
    title: "7. Storage, security and retention",
    body: [
      "We take reasonable steps intended to protect information against unauthorised access, loss, misuse, alteration or disclosure. No website, messaging service or electronic storage method can be guaranteed to be completely secure.",
      "We keep information only for as long as it is reasonably required for the purpose for which it was collected, for animal-welfare continuity and safeguarding, to resolve disputes, or to meet applicable legal, accounting and record-keeping requirements. When information is no longer needed, we aim to delete, anonymise or securely dispose of it as appropriate."
    ]
  },
  {
    title: "8. Photos, videos and stories",
    body: [
      "We may receive images and stories to help identify an animal, coordinate rescue or rehoming, document welfare needs or provide follow-up. We will seek appropriate permission before using identifiable images, testimonials or personal stories for public awareness, fundraising or promotional content, unless another lawful basis applies.",
      "Please tell us if you have concerns about an image or story that identifies you. We will review the request in light of consent, the purpose of publication and any applicable legal obligations."
    ]
  },
  {
    title: "9. External links, cookies and website technology",
    body: [
      "Our website may link to third-party services such as WhatsApp, Google Forms, Paystack, maps and social media platforms. Their privacy practices are governed by their own notices; please review those notices before submitting information on their services.",
      "The website may use essential browser storage or similar technologies to support basic site functions, such as remembering whether a notice has already appeared during your browsing session. We do not currently describe this as an advertising or cross-site tracking programme. Your browser settings can help you manage local storage and cookies, although changing them may affect website functionality."
    ]
  },
  {
    title: "10. Your privacy rights",
    body: [
      "Subject to applicable law and any relevant exceptions, you may ask us to explain how we use your personal information, request access to information we hold about you, object to certain processing, ask us to correct inaccurate or misleading information, or request deletion where we are no longer authorised or required to retain it.",
      "To make a request, email info@mrblackapl.co.ke with the subject line “Privacy Request”. We may need to verify your identity or authority before acting. We will respond within the time required by applicable law. You may also raise a complaint with Kenya's Office of the Data Protection Commissioner."
    ]
  },
  {
    title: "11. Children and young people",
    body: [
      "Our website and general communications are not designed to invite children to submit personal information independently. Where information about a child is genuinely needed for an animal-welfare or safeguarding matter, it should be provided by a parent, guardian or other person legally authorised to act for the child, and only to the extent necessary."
    ]
  },
  {
    title: "12. Changes to this notice",
    body: [
      "We may update this Privacy Policy when our services, information-handling practices or legal obligations change. The latest version will be published on this page with its review date. Please check this page periodically."
    ]
  }
];

export default function PrivacyPolicy() {
  return (
    <div>
      <section className="relative py-20 md:py-28" style={{ background: "linear-gradient(120deg, #080808 0%, #17130b 100%)" }}>
        <div className="container relative z-10 max-w-5xl">
          <div className="section-label">Transparency • Trust • Accountability</div>
          <div className="gold-line" />
          <div className="flex items-center gap-3 mt-6 mb-5">
            <ShieldCheck size={34} style={{ color: "#E49000" }} />
            <span className="text-sm uppercase tracking-widest" style={{ color: "#E49000" }}>Website Privacy Notice</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight" style={{ fontFamily: "'Playfair Display',serif" }}>
            Your Privacy <span style={{ color: "#E49000" }}>Matters</span>
          </h1>
          <p className="text-lg md:text-xl mt-6 max-w-3xl leading-relaxed" style={{ color: "#d0d0d0" }}>
            We respect the trust you place in Mr. Black APL when you contact us, apply to help an animal, volunteer or support our mission. This notice explains how personal information may be handled.
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-3 mt-8 text-sm" style={{ color: "#aaa" }}>
            <span>Applies in: Kenya</span><span>Published: 14 December 2026</span><span>Contact: info@mrblackapl.co.ke</span>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20" style={{ background: "#020202" }}>
        <div className="container max-w-5xl">
          <div className="apl-card p-6 md:p-8 mb-10" style={{ borderColor: "rgba(228,144,0,.35)" }}>
            <div className="flex items-center gap-3 mb-3">
              <LockKeyhole style={{ color: "#E49000" }} />
              <h2 className="text-xl font-bold text-white">A simple promise</h2>
            </div>
            <p className="leading-relaxed" style={{ color: "#ddd" }}>
              We use personal information to respond to people, coordinate animal welfare work and meet legitimate organisational responsibilities. We do not sell personal information, and we aim to collect only what is relevant to the task.
            </p>
          </div>

          <div className="space-y-5">
            {privacySections.map((section) => (
              <article key={section.title} className="apl-card p-6 md:p-8">
                <h2 className="text-xl md:text-2xl font-bold mb-4" style={{ color: "#E49000", fontFamily: "'Playfair Display',serif" }}>{section.title}</h2>
                <div className="space-y-3">
                  {section.body.map((paragraph, i) => (
                    <p key={i} className="leading-7 text-sm md:text-base" style={{ color: "#d0d0d0" }}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="apl-card p-6 md:p-8 mt-10" style={{ borderColor: "rgba(228,144,0,.35)" }}>
            <div className="flex items-center gap-3 mb-4">
              <Heart style={{ color: "#E49000" }} />
              <h2 className="text-xl font-bold text-white">Our adoption policy is part of our commitment</h2>
            </div>
            <p className="leading-7 text-sm md:text-base mb-5" style={{ color: "#d0d0d0" }}>
              Our separate Official Adoption by Donation and Responsible Rehoming Policy explains how we assess applications, arrange home checks, facilitate animal handovers and invite voluntary donations. It also explains the information-handling expectations that apply to adoption, foster and rehoming activities.
            </p>
            <Link href="/adoption-policy">
              <span className="btn-gold inline-flex">Read Adoption Policy <FileText size={16} /></span>
            </Link>
          </div>

          <div className="apl-card p-6 md:p-8 mt-6">
            <div className="flex items-center gap-3 mb-3">
              <Mail style={{ color: "#E49000" }} />
              <h2 className="text-xl font-bold text-white">Contact us about privacy</h2>
            </div>
            <p className="leading-7 text-sm mb-4" style={{ color: "#d0d0d0" }}>
              Questions, access requests, corrections or privacy concerns can be sent to our team.
            </p>
            <a href="mailto:info@mrblackapl.co.ke?subject=Privacy%20Request" className="text-sm font-semibold" style={{ color: "#E49000" }}>info@mrblackapl.co.ke</a>
            <div className="mt-5">
              <Link href="/contact"><span className="btn-outline-gold inline-flex">Contact Mr. Black APL <ExternalLink size={14} /></span></Link>
            </div>
          </div>

          <p className="text-xs leading-6 mt-8" style={{ color: "#777" }}>
            This notice is intended to explain our current website and organisational information practices in plain language. It should be reviewed against the organisation's actual forms, systems, service-provider agreements and retention procedures before being treated as a final legal compliance document.
          </p>
        </div>
      </section>
    </div>
  );
}
