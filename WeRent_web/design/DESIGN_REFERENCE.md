# WeRent Design Reference (captured from werent.ge)

## Global Design System

### Color Palette
| Token | Value | Usage |
|---|---|---|
| Primary Purple | #896CFF | Buttons, accents, pricing highlights, icons |
| Purple Hover | #7756FC | Button hover state |
| Dark Charcoal | #1F1F2E | Headings, body text |
| White | #FFFFFF | Backgrounds, button text |
| Light Gray | #EDEDED | Hover states, list backgrounds |
| Border Gray | #DCDCDD | Input borders |
| Secondary Text | #808080 | Muted/secondary text |
| Input Focus | #006CFA | Input focus border |
| Chart Hover | #FFD166 | Chart tooltip accent |
| Purple Fill | rgba(137,108,255,0.2) | Chart area fills |
| Shadow | rgba(68,68,68,0.11) | Card/button shadows |

### Typography
| Font | Weights | Usage |
|---|---|---|
| Montserrat | 100-900 | Display headings |
| Open Sans | 300-800 | Primary body text |
| Poppins | 300-700 | Secondary headings |
| Roboto | 300-700 | Fallback |

### Font Sizes (approx)
- H1: 40-48px, bold
- H2: 28-32px, bold
- H3: 18-24px, semibold (600)
- Body: 14-16px, regular (400)
- Small: 12-14px

### Shared UI Patterns
- Border radius: 12-20px on buttons/cards
- Button padding: 12px 18px
- Button hover: darker purple + translateY(-2px) + shadow
- Card hover: translateY(-5px)
- Generous whitespace between sections
- Subtle box shadows for depth

### Responsive Breakpoints
- Desktop: > 991px
- Tablet: 768px - 991px
- Mobile: < 768px
- Small mobile: < 480px

---

## Pages

### 1. Homepage (/)
Also serves as location page template — Tbilisi is default.

**Sections (top to bottom):**
1. **Header** — Logo left, nav center, language toggle + WhatsApp right
2. **Hero** — Large heading "[City] Car Rentals from €XX/day" + search form (pickup, return, date range, submit)
3. **Fleet Carousel** — Slick carousel, 7+ car images (4 desktop, 2 tablet, 1 mobile)
4. **Why Choose Us** — 4-column grid with icons: Cars for Every Trip, Fully Covered, Zero Deposit, 24/7 Support
5. **Most Popular Cars** — 4-car showcase with specs + pricing
6. **Why Rent with WeRent** — 4 benefit boxes with icons
7. **City Insights** — Descriptive paragraph about the location
8. **Average Monthly Rental Prices** — Chart.js bar chart (12 months)
9. **Cheapest Cars** — Grid of 5 car cards with pricing
10. **Top Pickup Locations** — Horizontal bar chart
11. **When to Book** — Line chart (advance booking vs price)
12. **Testimonials** — Carousel with Google reviews badge, 5-star ratings, customer photos
13. **City Rental Info** — 4-stat summary
14. **FAQ** — 6-item accordion
15. **Other Locations** — Cross-linking section
16. **Footer** — Locations, Contact, Company, About, Social, Legal

### 2. Location Pages (/batumi, /kutaisi, /tbilisi-airport, etc.)
Same template as homepage with:
- City-specific hero text and starting price
- City-specific insights paragraph
- City-specific FAQ questions
- City-specific testimonials
- Pre-selected location in search form dropdowns

### 3. Car Listing (/list-of-cars-to-rent)
**Layout:**
- Header + nav (same as all pages)
- Sort options: Low Price / High Price
- 4-column responsive grid of car cards

**Car Card Structure:**
- Car image (centered)
- Car name (e.g. "Toyota Corolla Hybrid")
- Drivetrain badge (FWD, 4WD, 2WD, 4X4)
- Year range
- Specs grid with icons: Passengers, Luggage, Doors, Fuel, Transmission
- Feature icons row: Parking Control, Collision Control, Bluetooth, Android Auto, Apple CarPlay, Cruise Control
- Price section: Days count, Discount %, Daily Price (strikethrough original + discounted), Pickup fee, Dropoff fee, Service fee, Total
- "No deposit required" label
- "Book now" purple button

### 4. Car Detail / Booking Page (/cars/[slug])
**Most important page — the booking flow.**

**Layout (top to bottom):**
1. Car image gallery (slider — 4/2/1 responsive)
2. Car specs grid with icons: Model year, Drive type, Use case, Fuel, Doors, Passengers, Transmission, Luggage
3. Feature icons row (Parking Control, Collision Control, Bluetooth, Android Auto, Apple CarPlay)
4. **Payment Method Tabs**: Pay by Cash (default) | Pay by Card (shows 3.5% warning)
5. **Accessories/Extras**: Checkboxes — Child Seat €4/day, Unlimited Wi-Fi €4/day
6. **Insurance Selection**: Radio buttons — Premium (included) vs Super Cover (€4/day) with comparison table
7. **Personal Details Form**: Full Name, Email*, Country*, Phone*, Additional Booking Info (textarea)
8. **Price Breakdown Sidebar**:
   - Days (count + date range)
   - Discount (% badge)
   - Daily Price (original strikethrough + discounted)
   - Pickup fee
   - Dropoff fee
   - Service Fee (€8)
   - Total Price (large purple text)
   - "No deposit required"
9. **Book Now button** (disabled until form valid, opacity 0.6 → 1.0)

### 5. About Us (/about-us)
- Hero with company intro (founded 2019)
- Client testimonials carousel (tourists + institutional: US Embassy, Estonian Embassy, Museum Hotel, Georgian Terrace Hotel, EU)
- 6-point value proposition (numbered list with descriptions)

### 6. Why Us (/why-us)
- Hero heading + intro paragraph
- Key stats: "Since 2019", "200+ Cars"
- CTA buttons: Contact Us, About Us
- 6 value proposition cards (numbered)

### 7. Team (/team)
- 3 team member cards in responsive grid
  - Nikoloz Vashadze — CEO & Co-Founder
  - Kristina Pawlak — CMO & Co-Founder
  - Luka Davitadze — Service and Maintenance Director
- Each card: photo, name, role

### 8. FAQ (/faqs)
- 19 Q&A items in accordion format
- Categories: requirements, vehicles, insurance, payment, liability, off-road

### 9. Blog (/blog)
- Blog post cards: featured image, title, date, excerpt
- Card links to /blog/[slug]
- Powered by Webflow CMS (will be Sanity in new build)

### 10. Contact (/contact-us)
- Contact form: First Name, Last Name, Email, Phone, Message
- 6 contact method cards with icons:
  - Email: info@werent.ge
  - Phone: +995 591 98 63 30
  - WhatsApp: +995 591 98 63 30
  - Office: 21 Giorgi Danelia, Tbilisi, Georgia
  - LinkedIn
  - Facebook

### 11. Terms & Conditions (/terms-and-conditions)
- 20 numbered sections of legal text
- Standard page layout with header/footer

### 12. Privacy Policy (/privacy-policy)
- Standard legal text page

---

## Navigation Structure

**Header Nav:**
- Logo (left)
- Home
- Locations dropdown: Tbilisi, Batumi, Kutaisi, Tbilisi Airport, Batumi Airport, Kutaisi Airport
- FAQ
- About Us dropdown: About Us, Team, Why Us
- Blog
- Contact
- Language toggle (EN/RU with flags)
- WhatsApp button (right)

**Footer:**
- Top Locations: Tbilisi, Tbilisi Airport, Batumi, Batumi Airport, Kutaisi, Kutaisi Airport
- Contact: Phone, WhatsApp, Email, Address (21 Giorgi Danelia, Tbilisi)
- Company: Home, FAQ, Contact
- About: Team, About Us, Why Us
- Legal: Terms and Conditions, Privacy Policy
- Social: Facebook, LinkedIn, YouTube, Instagram

---

## Fleet (20 cars on listing page)
1. Toyota Corolla Hybrid
2. Kia Picanto
3. Toyota Camry
4. Subaru XV Crosstrek
5. Toyota Prius
6. Jeep Renegade (x2 variants)
7. Kia Niro Hybrid
8. Subaru Forester
9. Kia Sportage
10. Toyota 4Runner (x2 variants)
11. Toyota CH-R
12. Lexus NX300
13. Mitsubishi Outlander Sport
14. Toyota RAV4
15. Toyota Sienna
16. Jeep Wrangler
17. Nissan X-Terra
18. Toyota Prado Camper

---

## Key Technical Notes from Current Site
- Slick carousel for all sliders
- Chart.js for data visualizations
- CryptoJS for localStorage encryption of booking data
- Make.com webhook for booking submission
- Google Tag Manager (GTM-MKMQ8W5T)
- Schema.org structured data (AutoRental, BreadcrumbList, FAQPage)
- nice-select library for styled dropdowns
- daterangepicker for date selection
