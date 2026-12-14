# Implementation Guide: Remaining Features

This guide covers optional site improvements and third-party integrations.

---

## 1. Paystack Donations

The Donate page uses Paystack-hosted payment links configured in
`client/src/pages/Donate.tsx`; it does not use a public API key or a webhook.
See [PAYSTACK_PUBLIC_KEY_SETUP.md](PAYSTACK_PUBLIC_KEY_SETUP.md) before changing
the donation integration.

---

## 2. Header News Ticker (Upcoming Events)

Add a scrolling ticker to the header showing upcoming events.

### Implementation

1. **Create Ticker Component**
   - File: `client/src/components/EventTicker.tsx`
   - Shows next 3 upcoming events
   - Auto-scrolls every 5 seconds
   - Clickable to navigate to Events page

2. **Sample Code**
   ```typescript
   import { useEffect, useState } from "react";
   import { Calendar } from "lucide-react";

   const upcomingEvents = [
     { title: "Adoption Drive — Westlands", date: "March 15, 2027" },
     { title: "Community Clinic — Dandora", date: "March 22, 2027" },
     { title: "Fundraiser Gala — Upper Hill", date: "April 5, 2027" },
   ];

   export default function EventTicker() {
     const [current, setCurrent] = useState(0);

     useEffect(() => {
       const interval = setInterval(() => {
         setCurrent((prev) => (prev + 1) % upcomingEvents.length);
       }, 5000);
       return () => clearInterval(interval);
     }, []);

     return (
       <div className="bg-oklch(0.72 0.18 75) text-oklch(0.08 0 0) py-2 px-4 text-center">
         <div className="flex items-center justify-center gap-2">
           <Calendar size={16} />
           <span style={{ fontFamily: "'Source Sans 3', sans-serif", fontWeight: 600 }}>
             {upcomingEvents[current].title} — {upcomingEvents[current].date}
           </span>
         </div>
       </div>
     );
   }
   ```

3. **Add to Layout**
   - Open `client/src/components/Layout.tsx`
   - Import EventTicker at top
   - Add `<EventTicker />` above the main navigation

4. **Styling**
   - Use gold background: `oklch(0.72 0.18 75)`
   - Dark text for contrast
   - Smooth fade transitions between events

---

## 3. Blackie Legacy Section (Home Page)

Add a tribute section to the Home page honoring Blackie, the inspiration behind Mr. Black APL.

### Implementation

1. **Create Blackie Section Component**
   - File: `client/src/components/BlackieHero.tsx`
   - Large hero image of Blackie
   - Emotional story text
   - Call-to-action: "Continue Blackie's Legacy"

2. **Sample Structure**
   ```typescript
   export default function BlackieHero() {
     return (
       <section style={{ background: "oklch(0.08 0 0)" }}>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
           {/* Image */}
           <div>
             <img 
               src="https://your-blackie-image-url.jpg" 
               alt="Blackie — The inspiration behind Mr. Black APL"
               style={{ borderRadius: "0.5rem" }}
             />
           </div>

           {/* Story */}
           <div>
             <div className="section-label">Our Inspiration</div>
             <div className="gold-line" />
             <h2 style={{ 
               fontFamily: "'Playfair Display', serif", 
               fontWeight: 900, 
               fontSize: "2.2rem", 
               color: "white",
               marginBottom: "1.5rem"
             }}>
               Meet <span style={{ color: "oklch(0.72 0.18 75)" }}>Blackie</span>
             </h2>
             <p style={{ 
               fontFamily: "'Source Sans 3', sans-serif",
               color: "oklch(0.65 0 0)",
               lineHeight: "1.8",
               marginBottom: "1.5rem"
             }}>
               Blackie's story inspired us to start Mr. Black APL. 
               [Add your Blackie story here — 2-3 paragraphs]
             </p>
             <a href="/about">
               <span className="btn-gold">Continue Blackie's Legacy</span>
             </a>
           </div>
         </div>
       </section>
     );
   }
   ```

3. **Add to Home Page**
   - Open `client/src/pages/Home.tsx`
   - Import BlackieHero component
   - Add section after the hero, before programs section

4. **Image Requirements**
   - High-quality photo of Blackie
   - Minimum 800x600px
   - Add the image to `client/public/`
   - Reference it from the site with a root-relative URL, such as `/blackie-photo.jpg`

---

## 4. Google Forms Integration (Volunteer Forms)

All 28 volunteer forms are already linked to real Google Forms. No additional setup needed!

**Current Status:**
- ✅ All forms linked in VolunteerHub.tsx
- ✅ WhatsApp group routing configured
- ✅ Form categories organized (Rescue, Rehabilitation, Adoption, Operations, Funding)

---

## 5. Newsletter Popup

The newsletter popup is **fully functional** and ready to use!

**Features:**
- ✅ Appears after scrolling 60% down the page
- ✅ Exit-intent trigger (mouse leaving viewport)
- ✅ Only shows once per session
- ✅ Email validation
- ✅ Success confirmation
- ✅ Smooth animations

**To Connect to Email Service:**

1. **Option A: Mailchimp (Recommended)**
   - Create account at https://mailchimp.com
   - Get API key from Account Settings
   - Update `client/src/components/NewsletterPopup.tsx`
   - Replace form submission with API call

2. **Option B: Zapier**
   - Create Zap: Webhook → Google Sheets
   - Capture emails in spreadsheet
   - Set up email automation

3. **Option C: Backend Integration**
   - Upgrade to web-db-user feature
   - Store emails in database
   - Send via SendGrid or similar

---

## 6. SEO & Analytics

**Already Implemented:**
- ✅ Meta tags for all pages
- ✅ Open Graph tags for social sharing
- ✅ Schema markup (Organization, Event, FAQPage)
- ✅ Sitemap.xml
- ✅ robots.txt
- ✅ Mobile-responsive design
- ✅ Fast page load times

**To Enable Google Analytics:**

1. Create Google Analytics account at https://analytics.google.com
2. Get your Measurement ID (starts with `G-`)
3. Configure the analytics provider's script and site ID before enabling tracking.

---

## Priority Implementation Order

1. **First:** Keep the existing Paystack payment links tested and current.
2. **Next:** Implement optional engagement features such as the event ticker.
3. **Then:** Connect the newsletter form to an email service if desired.

---

## Quick Reference: File Locations

| Feature | File Path |
|---------|-----------|
| Donate Page | `client/src/pages/Donate.tsx` |
| Volunteer Hub | `client/src/pages/VolunteerHub.tsx` |
| Events Page | `client/src/pages/Events.tsx` |
| Newsletter Popup | `client/src/components/NewsletterPopup.tsx` |
| Layout | `client/src/components/Layout.tsx` |
| Home Page | `client/src/pages/Home.tsx` |
| Global CSS | `client/src/index.css` |

---

## Support & Next Steps

1. **Paystack Setup Help:** https://paystack.com/docs/
2. **Domain Migration:** See `DOMAIN_MIGRATION_GUIDE.md`
3. **Questions?** Chat with the team on WhatsApp: +254 794 277 833

---

**Status:** Ready for Implementation  
**Last Updated:** June 17, 2026
