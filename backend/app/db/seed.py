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

    # 3. Products, Modules & Pricing Plans (Shaurya Software Flagship + Student/Parent Portal)
    prod_res = await db.execute(select(Product))
    if not prod_res.scalars().first():
        school = Product(
            slug="zean-school",
            code="01",
            name="Shaurya Software",
            category="Education ERP",
            vertical="education",
            tag="School Operation Management System",
            short_desc="Admissions, daily attendance with parent SMS, NEB/GPA marksheets, fees and accounting, inventory, and bus tracking.",
            hero_title="One operating system for",
            hero_emphasis="the whole school.",
            hero_subtitle="Admissions to alumni, exams to fee ledgers, classroom attendance to bus routes — modular cloud SaaS engineered specifically for Nepali schools.",
            specs=[
                {"label": "Grading", "value": "NEB / GPA / Custom"},
                {"label": "Billing", "value": "NPR Invoices & BS/AD"},
                {"label": "Alerts", "value": "Nepali & English SMS"},
            ],
            use_cases=["Primary & secondary schools", "Colleges & +2 institutes", "Boarding schools", "Multi-branch school networks"],
            highlights=["Attendance + Parent SMS", "NEB / GPA marksheets", "Fee ledger & transport"],
            starting_price_label="From NPR 3,999/mo",
            sort_order=1,
            is_published=True,
        )
        portal = Product(
            slug="student-portal",
            code="02",
            name="Student/Parent Portal",
            category="Education Companion",
            vertical="education",
            tag="Branded Web & Mobile Portal",
            short_desc="Well synced portal for students and parents to view live attendance, homework, exam results, and online fee receipts.",
            hero_title="A branded portal built around",
            hero_emphasis="your institution.",
            hero_subtitle="A perfectly tailored web and mobile portal for students and parents — configured to your exact academic modules, scale, and workflows.",
            specs=[
                {"label": "Branding", "value": "Your Logo & Domain"},
                {"label": "Access", "value": "Web + iOS/Android"},
                {"label": "Security", "value": "OTP + Role Scoped"},
            ],
            use_cases=["K-12 schools", "Colleges & +2 institutes", "Boarding schools", "Multi-campus institutions"],
            highlights=["Homework & syllabus", "Live attendance view", "Online fee receipts"],
            starting_price_label="From NPR 1,999/mo",
            sort_order=2,
            is_published=True,
        )
        db.add_all([school, portal])
        await db.flush()

        db.add_all([
            ProductModule(product_id=school.id, code="01", icon_name="GraduationCap", title="Student & Enrollment Management", body="Admissions, classes, sections, roll numbers, guardian contacts, and academic records.", spec="Bulk Excel import included", sort_order=1),
            ProductModule(product_id=school.id, code="02", icon_name="Fingerprint", title="Attendance & Parent SMS", body="Class and staff attendance with automatic morning absence SMS to parents.", spec="Mobile entry for teachers", sort_order=2),
            ProductModule(product_id=school.id, code="03", icon_name="ClipboardList", title="Examinations & NEB GPA", body="Custom marking schemes, GPA calculation, rank sheets, and printable marksheets.", spec="Saves 16+ hours every term", sort_order=3),
            ProductModule(product_id=school.id, code="04", icon_name="Wallet", title="Fees, Finance & Accounting", body="Fee structures, scholarships, sibling discounts, collections, and BS/AD ledgers.", spec="Student ledgers & receipts", sort_order=4),
            ProductModule(product_id=school.id, code="05", icon_name="Package", title="Staff, HR & Inventory", body="Faculty roles, permissions, store stock movements, purchasing, and vendor tracking.", spec="Role-based audit logs", sort_order=5),
            ProductModule(product_id=school.id, code="06", icon_name="Bus", title="Transport & Operations", body="Bus route assignments, scheduling, library book ledgers, and institutional documents.", spec="Route & document tracking", sort_order=6),

            ProductModule(product_id=portal.id, code="01", icon_name="BookOpen", title="Course & Content", body="Class timetables, syllabus trackers, daily homework, and downloadable study notes.", spec="PDF, slides & link attachments", sort_order=1),
            ProductModule(product_id=portal.id, code="02", icon_name="ClipboardList", title="Assignments", body="Digital submissions, grading rubrics, and direct teacher feedback threads.", spec="Deadline reminders built in", sort_order=2),
            ProductModule(product_id=portal.id, code="03", icon_name="CalendarCheck", title="Attendance View", body="Real-time class-wise attendance history visible to both students and guardians.", spec="Instant absence notifications", sort_order=3),
            ProductModule(product_id=portal.id, code="04", icon_name="Wallet", title="Online Fee Portal", body="View pending dues, pay online via Nepali gateways, and download digital receipts.", spec="Auto-syncs with Shaurya Software", sort_order=4),
        ])

        db.add_all([
            PricingPlan(product_id=school.id, name="Starter School", tag="Small & primary schools", monthly_price_npr=3999, yearly_discount_pct=15, capacity_label="Up to 300 students", max_scale=300, features=["Up to 300 students", "Attendance & exam grading", "Fee collection ledger", "Parent SMS alerts", "Kathmandu phone & email support"], is_recommended=False, sort_order=1),
            PricingPlan(product_id=school.id, name="Standard School", tag="Growing K-12 institutions", monthly_price_npr=5999, yearly_discount_pct=15, capacity_label="Up to 1,000 students", max_scale=1000, features=["Up to 1,000 students", "Student & Parent Portal", "Timetable & NEB/GPA grading", "Inventory & bus transport", "Fee ledgers & digital receipts", "Priority support"], is_recommended=True, sort_order=2),
            PricingPlan(product_id=school.id, name="Enterprise Campus", tag="Multi-branch & custom", monthly_price_npr=9999, yearly_discount_pct=15, capacity_label="Unlimited students", max_scale=None, features=["Unlimited students", "Multi-branch administration", "Custom academic modules", "Dedicated on-site onboarding", "API & biometric integration", "24×7 priority SLA"], is_recommended=False, sort_order=3),

            PricingPlan(product_id=portal.id, name="Starter", tag="Small institution portal", monthly_price_npr=1999, yearly_discount_pct=15, capacity_label="Up to 500 users", max_scale=500, features=["Up to 500 student/parent logins", "Notifications & circulars", "Live attendance view", "Institution logo & colors"], is_recommended=False, sort_order=1),
            PricingPlan(product_id=portal.id, name="Custom Build", tag="Tailored to your workflows", monthly_price_npr=0, yearly_discount_pct=0, capacity_label="Unlimited users", max_scale=None, features=["Custom modules & workflows", "Branded iOS & Android app", "OTP & role-based scoping", "Dedicated engineering support"], is_recommended=True, is_custom_quote=True, sort_order=2),
        ])

    # 4. Initial Testimonials
    test_res = await db.execute(select(Testimonial))
    if not test_res.scalars().first():
        db.add_all([
            Testimonial(
                quote="Parents finally receive attendance SMS, fee reminders, and term results on time. Our administration saves at least two full days every month.",
                author_name="Sabina Karki",
                author_role="Principal, Himalaya Public School",
                city="Lalitpur",
                product_label="Shaurya Software",
                sort_order=1,
            ),
            Testimonial(
                quote="Migrating years of messy student registers and fee Excel sheets into Shaurya Software took less than a week with zero disruption to classes.",
                author_name="Bikram Adhikari",
                author_role="Director, Valley Model Secondary School",
                city="Bhaktapur",
                product_label="Shaurya Software",
                sort_order=2,
            ),
            Testimonial(
                quote="NEB marksheets and class-wise fee reconciliation used to take our team a whole week—now it is done in one afternoon.",
                author_name="Prakash Gurung",
                author_role="Accountant, Pokhara Academic College",
                city="Pokhara",
                product_label="Shaurya Software + Parent Portal",
                sort_order=3,
            ),
        ])

    # 5. Initial Client Logos
    client_res = await db.execute(select(ClientLogo))
    if not client_res.scalars().first():
        db.add_all([
            ClientLogo(name="Himalaya Public School", city="Lalitpur", vertical="education", sort_order=1),
            ClientLogo(name="Everest Academy", city="Kathmandu", vertical="education", sort_order=2),
            ClientLogo(name="Valley Model Secondary", city="Bhaktapur", vertical="education", sort_order=3),
            ClientLogo(name="Annapurna College", city="Pokhara", vertical="education", sort_order=4),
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
                question="How does billing work—do you support NPR invoicing?",
                answer="All plans and engagements are billed transparently in NPR with VAT-ready invoices and direct bank transfer support tailored for Nepali institutions.",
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
