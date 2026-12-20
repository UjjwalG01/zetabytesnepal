import asyncio
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.security import hash_password
from app.db.base import Base
from app.db.session import AsyncSessionLocal, engine
from app.models.cms import (
    ClientLogo,
    FaqItem,
    PricingPlan,
    Product,
    ProductModule,
    SiteSetting,
    Testimonial,
    User,
)


async def seed_database(db: AsyncSession) -> None:
    # 1. Superadmin account
    admin_res = await db.execute(select(User).where(User.email == settings.SEED_ADMIN_EMAIL.lower()))
    if admin_res.scalar_one_or_none() is None:
        db.add(
            User(
                email=settings.SEED_ADMIN_EMAIL.lower(),
                full_name=settings.SEED_ADMIN_NAME,
                password_hash=hash_password(settings.SEED_ADMIN_PASSWORD),
                role="superadmin",
                is_active=True,
            )
        )

    # 2. Global Site Settings
    settings_res = await db.execute(select(SiteSetting).where(SiteSetting.id == 1))
    if settings_res.scalar_one_or_none() is None:
        db.add(
            SiteSetting(
                id=1,
                company_name="Zetabytes Nepal",
                tagline="Smart Operations, Smarter Decisions",
                phone="9716801616",
                phone_display="+977 971-6801616",
                whatsapp="9716801616",
                email="info@zetabytesnepal.com.np",
                address="Chabahil-07, Kathmandu, Nepal",
                coordinates="27.7172° N, 85.3490° E",
                social_links={
                    "facebook": "https://www.facebook.com/profile.php?id=61591654724497",
                    "instagram": "https://www.instagram.com/zetabytenepal/",
                    "linkedin": "#",
                    "youtube": "https://www.youtube.com/",
                    "twitter": "https://www.x.com/",
                },
                announcement_bar=None,
                hero_eyebrow="Kathmandu Software Engineering · Enterprise SaaS",
                hero_title="Software engineering built for",
                hero_emphasis="modern organizations.",
                hero_subtitle="Zetabytes Nepal builds scalable cloud platforms, enterprise SaaS, and custom digital products engineered in Kathmandu for growing businesses and institutions.",
                hero_checks=[
                    "Dedicated engineering team",
                    "Transparent NPR pricing",
                    "End-to-end onboarding & support",
                ],
                stats=[
                    {"label": "Active Organizations", "value": 45, "suffix": "+", "sub": "Businesses & institutions served"},
                    {"label": "Daily Active Users", "value": 1200, "suffix": "+", "sub": "Across web & mobile platforms"},
                    {"label": "Cities Reached", "value": 18, "suffix": "", "sub": "Deployed across Nepal"},
                    {"label": "Platform Uptime", "value": 99.9, "suffix": "%", "decimals": 1, "sub": "Cloud infrastructure SLA"},
                ],
                cta_eyebrow="Zetabytes Nepal",
                cta_title="Ready to take control of your",
                cta_emphasis="operations?",
                cta_subtitle="Talk directly with our Kathmandu engineering team and see how Zetabytes fits your workflow.",
                about_headline="Engineering dependable software in Nepal.",
                about_story=[
                    "Zetabytes Nepal is a Kathmandu-based software engineering company focused on building dependable cloud platforms, SaaS products, and custom digital systems for growing organizations.",
                    "We combine practical product design with solid engineering — delivering local payment integrations, clean data migration, and direct support from the engineers who build the software.",
                    "Today, our platforms power organizations and daily operations across 18 cities in Nepal.",
                ],
                about_cities=[
                    "Kathmandu", "Lalitpur", "Bhaktapur", "Pokhara", "Bharatpur",
                    "Butwal", "Biratnagar", "Dharan", "Itahari", "Hetauda",
                ],
            )
        )

    # 3. Products, Modules & Pricing Plans
    prod_res = await db.execute(select(Product))
    if not prod_res.scalars().first():
        fitness = Product(
            slug="zean-fitness",
            code="01",
            name="Zean Fitness",
            category="Fitness & Wellness",
            vertical="fitness",
            tag="Gym & Club Operating System",
            short_desc="Biometric gate control, automated renewals, PT scheduling, and eSewa/Khalti billing built for Nepali gyms.",
            hero_title="Run your gym like a",
            hero_emphasis="modern brand.",
            hero_subtitle="From single studios in Patan to multi-branch chains — automate biometric check-ins, class bookings, eSewa/Khalti billing, and member renewals.",
            specs=[
                {"label": "Deployment", "value": "3–5 Days"},
                {"label": "Gate Hardware", "value": "ZKTeco / RFID / QR"},
                {"label": "Payments", "value": "eSewa, Khalti, Cash"},
            ],
            use_cases=["Independent gyms", "Multi-branch fitness chains", "Yoga & pilates studios", "CrossFit boxes", "Corporate wellness centers"],
            highlights=["Biometric & QR gates", "eSewa / Khalti billing", "PT & class scheduling"],
            starting_price_label="From NPR 1,999/mo",
            sort_order=1,
            is_published=True,
        )
        school = Product(
            slug="zean-school",
            code="02",
            name="Zean School",
            category="Education",
            vertical="education",
            tag="School Operation Management",
            short_desc="Admissions, class attendance with parent SMS, custom marksheets, fee ledgers, and bus route tracking.",
            hero_title="One operating system for",
            hero_emphasis="the whole school.",
            hero_subtitle="Admissions to alumni, exams to fee ledgers, classroom attendance to bus routes — modular software tailored to Nepali schools.",
            specs=[
                {"label": "Deployment", "value": "5–7 Days"},
                {"label": "Grading", "value": "NEB / GPA / Custom"},
                {"label": "Alerts", "value": "Nepali & English SMS"},
            ],
            use_cases=["Primary & secondary schools", "Colleges & +2 institutes", "Boarding schools", "Language & tuition centers", "Multi-branch school networks"],
            highlights=["Attendance + Parent SMS", "GPA & NEB marksheets", "Fee ledger & transport"],
            starting_price_label="From NPR 3,999/mo",
            sort_order=2,
            is_published=True,
        )
        portal = Product(
            slug="student-portal",
            code="03",
            name="Student Portal",
            category="Education Companion",
            vertical="education",
            tag="Branded Web & Mobile Portal",
            short_desc="White-labeled portal for students and parents to view live attendance, homework, exam results, and fee receipts.",
            hero_title="A branded portal built around",
            hero_emphasis="your institution.",
            hero_subtitle="A white-labeled web and mobile portal for students and parents — configured to your exact academic modules, scale, and workflows.",
            specs=[
                {"label": "Branding", "value": "Your Logo & Domain"},
                {"label": "Access", "value": "Web + iOS/Android"},
                {"label": "Security", "value": "OTP + Role Scoped"},
            ],
            use_cases=["Colleges & universities", "Boarding schools", "Coaching institutes", "Vocational academies", "Multi-campus institutions"],
            highlights=["Homework & syllabus", "Live attendance view", "Online fee receipts"],
            starting_price_label="From NPR 1,999/mo",
            sort_order=3,
            is_published=True,
        )
        member_app = Product(
            slug="zean-member-app",
            code="04",
            name="Zean Member App",
            category="Fitness Companion",
            vertical="fitness",
            tag="Digital Pass & Class Booking App",
            short_desc="QR entry pass, self-service class bookings, instant digital renewals, and workout streak tracking for members.",
            hero_title="A member-first",
            hero_emphasis="mobile experience.",
            hero_subtitle="A branded companion app with QR gate passes, class bookings, dues payment, and workout progress — plugs straight into Zean Fitness.",
            specs=[
                {"label": "Entry", "value": "Dynamic QR Pass"},
                {"label": "Renewals", "value": "eSewa & Khalti"},
                {"label": "Sync", "value": "Real-time with Desk"},
            ],
            use_cases=["Boutique gyms", "Multi-branch fitness chains", "Yoga & pilates studios", "Wellness clubs", "Sports academies"],
            highlights=["Digital QR entry pass", "One-tap renewals", "Workout streak logs"],
            starting_price_label="From NPR 1,499/mo",
            sort_order=4,
            is_published=True,
        )
        db.add_all([fitness, school, portal, member_app])
        await db.flush()

        db.add_all([
            ProductModule(product_id=fitness.id, code="01", icon_name="Users", title="Member Management", body="Complete profiles, freeze/unfreeze plans, renewals, and family or corporate accounts.", spec="Unlimited history & auto-expiry alerts", sort_order=1),
            ProductModule(product_id=fitness.id, code="02", icon_name="CalendarCheck", title="Biometric Attendance", body="Fingerprint, RFID, and QR check-ins synced with real-time turnstile gates.", spec="Offline buffer with instant cloud sync", sort_order=2),
            ProductModule(product_id=fitness.id, code="03", icon_name="ClipboardList", title="Class & PT Bookings", body="Recurring class schedules, waitlists, trainer calendars, and self-booking.", spec="Auto-tracks trainer PT commissions", sort_order=3),
            ProductModule(product_id=fitness.id, code="04", icon_name="Wallet", title="Payments & POS", body="eSewa, Khalti, cards, VAT-ready invoices, and in-club supplement retail POS.", spec="Daily counter reconciliation report", sort_order=4),
            ProductModule(product_id=fitness.id, code="05", icon_name="BarChart3", title="Reports & Forecast", body="Live churn radar, retention cohorts, member LTV, and monthly revenue forecasts.", spec="Exportable to Excel & PDF", sort_order=5),
            ProductModule(product_id=fitness.id, code="06", icon_name="UserCog", title="Staff & Payroll", body="Shift rosters, trainer session commissions, and attendance-linked payroll.", spec="Role-based front-desk permissions", sort_order=6),

            ProductModule(product_id=school.id, code="01", icon_name="GraduationCap", title="Student Information", body="Admissions, sections, roll numbers, guardian contacts, and digital document vault.", spec="Bulk Excel import included", sort_order=1),
            ProductModule(product_id=school.id, code="02", icon_name="CalendarCheck", title="Attendance & SMS", body="Class and subject attendance with automatic morning absence SMS to parents.", spec="Mobile entry for teachers", sort_order=2),
            ProductModule(product_id=school.id, code="03", icon_name="BookOpen", title="Exams & Grading", body="Custom marking schemes, GPA calculation, rank sheets, and printable marksheets.", spec="Saves 16+ hours every term", sort_order=3),
            ProductModule(product_id=school.id, code="04", icon_name="Wallet", title="Fee Management", body="Fee heads, scholarships, sibling discounts, online gateways, and auto-reminders.", spec="eSewa, Khalti & counter receipts", sort_order=4),
            ProductModule(product_id=school.id, code="05", icon_name="MessageSquare", title="Parent Communication", body="Parent app, daily homework updates, holiday circulars, and direct messaging.", spec="Instant push + SMS fallback", sort_order=5),
            ProductModule(product_id=school.id, code="06", icon_name="Bus", title="Transport & Library", body="Bus route assignments, GPS tracking, library book issue/return, and fine tracking.", spec="Barcode-ready library ledger", sort_order=6),

            ProductModule(product_id=portal.id, code="01", icon_name="BookOpen", title="Course & Content", body="Class timetables, syllabus trackers, daily homework, and downloadable study notes.", spec="PDF, slides & link attachments", sort_order=1),
            ProductModule(product_id=portal.id, code="02", icon_name="ClipboardList", title="Assignments", body="Digital submissions, grading rubrics, and direct teacher feedback threads.", spec="Deadline reminders built in", sort_order=2),
            ProductModule(product_id=portal.id, code="03", icon_name="CalendarCheck", title="Attendance View", body="Real-time class-wise attendance history visible to both students and guardians.", spec="Instant absence notifications", sort_order=3),
            ProductModule(product_id=portal.id, code="04", icon_name="Wallet", title="Fee Portal", body="View pending dues, pay online via Nepali gateways, and download digital receipts.", spec="Auto-syncs with Zean School", sort_order=4),

            ProductModule(product_id=member_app.id, code="01", icon_name="Users", title="Digital Membership", body="Dynamic QR entry pass, active plan status, and instant profile management.", spec="Works with front-desk scanners", sort_order=1),
            ProductModule(product_id=member_app.id, code="02", icon_name="CalendarCheck", title="Class Bookings", body="Browse live class schedules, reserve spots, and auto-join from waitlists.", spec="One-tap cancellation rules", sort_order=2),
            ProductModule(product_id=member_app.id, code="03", icon_name="Wallet", title="Payments & Renewals", body="Renew memberships and settle PT dues directly via eSewa, Khalti, or card.", spec="Instant invoice history", sort_order=3),
            ProductModule(product_id=member_app.id, code="04", icon_name="BarChart3", title="Progress Tracking", body="Attendance streaks, body composition metrics, and personal training logs.", spec="Boosts member retention", sort_order=4),
        ])

        db.add_all([
            PricingPlan(product_id=fitness.id, name="Basic", tag="Single studio or boutique gym", monthly_price_npr=1999, yearly_discount_pct=15, capacity_label="Up to 500 members", max_scale=500, features=["Up to 500 active members", "Attendance & check-in logs", "Basic class bookings", "Payments & digital receipts", "Email & phone support"], is_recommended=False, sort_order=1),
            PricingPlan(product_id=fitness.id, name="Premium", tag="Growing & multi-branch clubs", monthly_price_npr=2999, yearly_discount_pct=15, capacity_label="Unlimited members", max_scale=None, features=["Unlimited active members", "ZKTeco biometric & QR gates", "Advanced PT & class scheduling", "Churn reports & revenue forecast", "Staff rosters & PT commissions", "Priority Kathmandu support"], is_recommended=True, sort_order=2),

            PricingPlan(product_id=school.id, name="Basic", tag="Small & primary schools", monthly_price_npr=3999, yearly_discount_pct=15, capacity_label="Up to 300 students", max_scale=300, features=["Up to 300 students", "Attendance & exam grading", "Fee collection ledger", "Parent SMS alerts", "Email & phone support"], is_recommended=False, sort_order=1),
            PricingPlan(product_id=school.id, name="Standard", tag="Growing K-12 institutions", monthly_price_npr=5999, yearly_discount_pct=15, capacity_label="Up to 1,000 students", max_scale=1000, features=["Up to 1,000 students", "Parent companion app", "Timetable & NEB/GPA grading", "Library & bus transport", "eSewa & Khalti fee payments", "Priority support"], is_recommended=True, sort_order=2),
            PricingPlan(product_id=school.id, name="Premium", tag="Multi-branch & custom", monthly_price_npr=9999, yearly_discount_pct=15, capacity_label="Unlimited students", max_scale=None, features=["Unlimited students", "Multi-branch administration", "Custom academic modules", "Dedicated on-site onboarding", "API & biometric integration", "24×7 priority SLA"], is_recommended=False, sort_order=3),

            PricingPlan(product_id=portal.id, name="Starter", tag="Small institution portal", monthly_price_npr=1999, yearly_discount_pct=15, capacity_label="Up to 500 users", max_scale=500, features=["Up to 500 student/parent logins", "Notifications & circulars", "Live attendance view", "Institution logo & colors"], is_recommended=False, sort_order=1),
            PricingPlan(product_id=portal.id, name="Custom Build", tag="Tailored to your workflows", monthly_price_npr=0, yearly_discount_pct=0, capacity_label="Unlimited users", max_scale=None, features=["Custom modules & workflows", "Branded iOS & Android app", "SSO & role-based scoping", "Dedicated engineering support"], is_recommended=True, is_custom_quote=True, sort_order=2),

            PricingPlan(product_id=member_app.id, name="Standard App", tag="Companion to Zean Fitness", monthly_price_npr=1499, yearly_discount_pct=15, capacity_label="Synced with your gym", max_scale=None, features=["Digital QR entry pass", "Class schedule & bookings", "eSewa / Khalti plan renewals", "Attendance streak tracking"], is_recommended=True, sort_order=1),
            PricingPlan(product_id=member_app.id, name="White-Label App", tag="Your own Play Store & App Store brand", monthly_price_npr=0, yearly_discount_pct=0, capacity_label="Multi-branch ready", max_scale=None, features=["Published under your gym name", "Custom branding & push offers", "Body metrics & PT workout logs", "Dedicated onboarding"], is_recommended=False, is_custom_quote=True, sort_order=2),
        ])

    # 4. Initial Testimonials
    test_res = await db.execute(select(Testimonial))
    if not test_res.scalars().first():
        db.add_all([
            Testimonial(
                quote="Renewals, dues, and attendance used to eat our entire morning. Zean Fitness turned front-desk admin into a 10-minute check.",
                author_name="Aashish Sharma",
                author_role="Owner, Peak Fitness",
                city="Kathmandu",
                product_label="Zean Fitness",
                sort_order=1,
            ),
            Testimonial(
                quote="Parents finally receive fee reminders and term results on time. Our administration saves at least two full days every month.",
                author_name="Sabina Karki",
                author_role="Principal, Himalaya Public School",
                city="Lalitpur",
                product_label="Zean School",
                sort_order=2,
            ),
            Testimonial(
                quote="Their engineers came on-site in Pokhara. Migrating years of messy Excel sheets took less than a week with zero downtime.",
                author_name="Rajesh Thapa",
                author_role="Director, Pokhara Sports Club",
                city="Pokhara",
                product_label="Zean Fitness + Member App",
                sort_order=3,
            ),
        ])

    # 5. Initial Client Logos
    client_res = await db.execute(select(ClientLogo))
    if not client_res.scalars().first():
        db.add_all([
            ClientLogo(name="Peak Fitness Kathmandu", city="Kathmandu", vertical="fitness", sort_order=1),
            ClientLogo(name="Himalaya Public School", city="Lalitpur", vertical="education", sort_order=2),
            ClientLogo(name="Pokhara Sports Club", city="Pokhara", vertical="fitness", sort_order=3),
            ClientLogo(name="Everest Academy", city="Bhaktapur", vertical="education", sort_order=4),
        ])

    # 6. Initial FAQs
    faq_res = await db.execute(select(FaqItem))
    if not faq_res.scalars().first():
        db.add_all([
            FaqItem(
                question="What services and products does Zetabytes Nepal offer?",
                answer="Zetabytes Nepal builds both ready-to-deploy SaaS platforms and tailored software systems—including web applications, mobile companion apps, cloud infrastructure, and third-party hardware/API integrations.",
                sort_order=1,
            ),
            FaqItem(
                question="Can you migrate our existing spreadsheets or legacy software data?",
                answer="Yes. Our engineering team cleans, validates, and migrates your existing records from Excel or legacy systems as part of onboarding so your team transitions smoothly without losing historical data.",
                sort_order=2,
            ),
            FaqItem(
                question="How does billing work—do you support NPR and local payment gateways?",
                answer="All plans and engagements are billed transparently in NPR with VAT-ready invoices. Our platforms also support native eSewa, Khalti, Fonepay, and bank transfer integrations.",
                sort_order=3,
            ),
            FaqItem(
                question="Can your platforms integrate with our existing hardware or internal tools?",
                answer="Yes. We build custom APIs and integrations for biometric devices, QR scanners, SMS gateways, accounting tools, and existing internal databases.",
                sort_order=4,
            ),
            FaqItem(
                question="What kind of ongoing support do we receive after deployment?",
                answer="Every client gets direct access to our Kathmandu engineering and support team via phone, WhatsApp, and on-site visits when needed—ensuring reliable uptime and fast turnaround.",
                sort_order=5,
            ),
        ])

    await db.commit()


async def main() -> None:
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    async with AsyncSessionLocal() as session:
        await seed_database(session)
    print("Seed completed successfully.")


if __name__ == "__main__":
    asyncio.run(main())
