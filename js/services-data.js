/* ============================================================
   LunovaDigital — Services Data (Single Source of Truth)
   9 services. Used by both index.html (megamenu) and
   service.html (full page rendering).
   ============================================================ */

window.ALL_SERVICES = [
    {
        slug: 'ecommerce',
        name: 'E-Commerce Solutions',
        short: 'E-Commerce',
        desc: 'Shopify, WooCommerce, custom carts',
        icon: `<path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>`,
        bg: '#ffedd5', stroke: '#ea580c',
        color: '#ea580c', colorLight: '#ffedd5'
    },
    {
        slug: 'wordpress',
        name: 'Custom WordPress Website',
        short: 'WordPress Sites',
        desc: 'Bespoke themes, headless WP, ACF',
        icon: `<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>`,
        bg: '#dbeafe', stroke: '#2563eb',
        color: '#2563eb', colorLight: '#dbeafe'
    },
    {
        slug: 'saas',
        name: 'SaaS Product Development',
        short: 'SaaS Products',
        desc: 'Multi-tenant platforms, billing, auth',
        icon: `<path d="M21 16V8a2 2 0 00-1-1.73L13 2.27a2 2 0 00-2 0L4 6.27A2 2 0 003 8v8a2 2 0 001 1.73L11 21.73a2 2 0 002 0L20 17.73A2 2 0 0021 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/>`,
        bg: '#dcfce7', stroke: '#059669',
        color: '#059669', colorLight: '#dcfce7'
    },
    {
        slug: 'consultation',
        name: 'Technical Consultation',
        short: 'Consulting',
        desc: 'Architecture, audits, scaling strategy',
        icon: `<path d="M21 15a4 4 0 0 1-4 4H7l-4 4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/>`,
        bg: '#fef3c7', stroke: '#d97706',
        color: '#d97706', colorLight: '#fef3c7'
    },
    {
        slug: 'cloud',
        name: 'Cloud & DevOps',
        short: 'Cloud/DevOps',
        desc: 'CI/CD, infra, scaling, monitoring',
        icon: `<path d="M3 15a4 4 0 0 1 4-4h1a5 5 0 0 1 9.7-1A4 4 0 1 1 19 19H7a4 4 0 0 1-4-4z"/>`,
        bg: '#dcfce7', stroke: '#16a34a',
        color: '#16a34a', colorLight: '#dcfce7'
    },

    {
        slug: 'erp',
        name: 'ERP Solutions',
        short: 'ERP Solutions',
        desc: 'Inventory, finance, HR, operations',
        icon: `<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>`,
        bg: '#e0e7ff', stroke: '#4338ca',
        color: '#4338ca', colorLight: '#e0e7ff'
    },
];

/* -------------------- FULL PAGE DATA per service -------------------- */
window.SERVICES = {

    'ecommerce': {
        slug: 'ecommerce', name: 'E-Commerce Solutions', badgeLabel: 'E-Commerce',
        heroPre: 'Stores that', heroTitleAccent: 'sell',
        heroSub: 'High-converting online stores built on Shopify, WooCommerce, or custom stacks. Designed to maximise AOV and turn first-time buyers into lifetime customers.',
        cardLabel: 'E-COMMERCE', cardMetric: '+180%', cardMetricSub: 'Average conversion lift after redesign',
        cardTags: ['Shopify', 'WooCommerce', 'Stripe', 'Headless'],
        color: '#ea580c', colorLight: '#ffedd5',
        stats: [
            { num: '120+', label: 'Stores Launched' },
            { num: '+180%', label: 'Avg Conversion Lift' },
            { num: '$24M', label: 'GMV Processed' },
            { num: '4.9★', label: 'Client Rating' },
            { num: '30%', label: 'AOV Increase' }
        ],
        subservices: [
            { icon: '🛍️', title: 'Custom Shopify Themes', desc: 'Pixel-perfect Shopify themes built from scratch — fast, accessible, and tailored to your brand. Zero bloated apps.', tags: ['Shopify', 'Liquid', 'Hydrogen', 'Polaris'] },
            { icon: '🧩', title: 'WooCommerce Stores', desc: 'Full WooCommerce builds with custom checkout flows, subscription support, and deep WordPress integration.', tags: ['WooCommerce', 'PHP', 'WP', 'ACF'] },
            { icon: '⚡', title: 'Headless Commerce', desc: 'Decoupled storefronts powered by Next.js + Shopify Storefront API or BigCommerce — sub-second load times.', tags: ['Next.js', 'Shopify API', 'GraphQL', 'Vercel'] },
            { icon: '💳', title: 'Custom Checkout Flows', desc: 'Reduce abandonment with one-click checkout, address autofill, dynamic upsells, and Apple/Google Pay support.', tags: ['Stripe', 'Bolt', 'Shop Pay', 'Klarna'] },
            { icon: '📦', title: 'Inventory & ERP Sync', desc: 'Real-time inventory sync with NetSuite, SAP, or custom ERPs. Multi-warehouse, multi-currency ready.', tags: ['NetSuite', 'SAP', 'Multi-warehouse', 'API'] },
            { icon: '🚀', title: 'Migration & Re-platforming', desc: 'Move from Magento, BigCommerce, or legacy platforms with zero downtime, full SEO preservation, and 301 mapping.', tags: ['Migration', 'SEO', '301 Maps', 'Zero-downtime'] }
        ],
        process: [
            { icon: '🔍', title: 'Audit & Strategy', desc: 'Funnel teardown, competitor benchmarking, and a roadmap focused on revenue.' },
            { icon: '🎨', title: 'Design & UX', desc: 'Conversion-driven UI design with micro-animations and trust signals.' },
            { icon: '🛠️', title: 'Build & Integrate', desc: 'Develop, integrate payments, shipping, ERP, and CRM. QA across devices.' },
            { icon: '📈', title: 'Launch & Optimise', desc: 'Go-live + ongoing CRO experiments, A/B tests, and analytics tuning.' }
        ],
        features: [
            { icon: '⚡', color: '#fef3c7', iconColor: '#d97706', title: 'Sub-2s Load', desc: 'Core Web Vitals all-green by default — Google rewards your store.' },
            { icon: '🛒', color: '#ffedd5', iconColor: '#ea580c', title: 'Cart Recovery', desc: 'Built-in abandonment flows recover 12-18% of lost carts on average.' },
            { icon: '🌍', color: '#dbeafe', iconColor: '#2563eb', title: 'Multi-Currency', desc: 'Auto-detect locale, switch currency, taxes, and shipping seamlessly.' },
            { icon: '🔒', color: '#dcfce7', iconColor: '#16a34a', title: 'PCI Compliant', desc: 'Stripe-grade security, fraud detection, and 3DS authentication.' },
            { icon: '📊', color: '#ede9fe', iconColor: '#7c3aed', title: 'Analytics Built-in', desc: 'GA4, Meta CAPI, server-side tracking — fully cookie-less ready.' },
            { icon: '🔁', color: '#fce7f3', iconColor: '#db2777', title: 'Subscription Ready', desc: 'Recharge, Bold, or custom — recurring revenue flows from day one.' }
        ],
        tech: ['Shopify', 'WooCommerce', 'Next.js', 'Stripe', 'Klaviyo', 'Algolia', 'Sanity', 'Tailwind', 'Webhooks', 'GraphQL', 'Vercel', 'GA4'],
        cases: [
            { title: 'Verde Co. Eco-Goods', cat: 'Shopify Store', result: '+220% AOV in 90 days', color1: '#064e3b', color2: '#059669' },
            { title: 'Bloom Floral', cat: 'Headless Commerce', result: '+180% conversion rate', color1: '#4c1d95', color2: '#db2777' },
            { title: 'Atelier Boots', cat: 'WooCommerce', result: '$1.2M Q1 revenue', color1: '#1c1917', color2: '#ea580c' },
            { title: 'Pulse Supplements', cat: 'Subscription Box', result: '70% subscriber retention', color1: '#0c4a6e', color2: '#0284c7' }
        ],
        pricing: [
            { plan: 'Launch', price: '$5,999', period: 'one-time', desc: 'Get a clean, conversion-ready store live in weeks.', features: ['Shopify or WooCommerce', 'Up to 50 products', 'Mobile-first design', 'Payment & shipping setup', 'Basic SEO', '3 months support'] },
            { plan: 'Scale', price: '$14,999', period: 'one-time', desc: 'A bespoke store engineered for serious growth.', features: ['Custom theme/build', 'Headless option', 'CRO landing pages', 'Subscription support', 'ERP/CRM sync', '6 months support', 'Advanced analytics'], popular: true },
            { plan: 'Enterprise', price: 'Custom', period: 'tailored', desc: 'Multi-region, multi-store flagship operations.', features: ['Multi-store / multi-region', 'Custom integrations', 'SLA & 24/7 support', 'Dedicated team', 'Migration included', 'Quarterly CRO sprints'] }
        ],
        faq: [
            { q: 'Shopify or WooCommerce — which should I choose?', a: 'Shopify wins for hands-off scaling and reliability; WooCommerce wins for full customisation and lower per-sale fees. We help you pick during discovery based on volume, customisation, and your team.' },
            { q: 'Can you migrate my existing store?', a: 'Yes — we migrate from Magento, BigCommerce, Wix, Squarespace, or legacy carts with full SEO preservation, 301 mapping, and zero downtime.' },
            { q: 'Do you handle integrations with my ERP/CRM?', a: 'Absolutely. We integrate with NetSuite, SAP, HubSpot, Salesforce, Klaviyo, and bespoke systems through custom middleware or native apps.' },
            { q: 'How long until launch?', a: 'A standard Launch project ships in 3–5 weeks. Scale builds typically take 8–12 weeks. Enterprise multi-region projects 16+ weeks.' },
            { q: 'Will my store rank on Google?', a: 'Yes — we build with technical SEO baked in: schema markup, fast Core Web Vitals, sitemap, semantic HTML, and image optimisation.' }
        ],
        marquee1: ['Shopify', 'WooCommerce', 'Headless Commerce', 'Stripe', 'Klaviyo', 'Algolia Search', 'Subscription Billing', 'Multi-currency', 'Apple Pay', 'Shop Pay'],
        marquee2: ['Conversion Rate Optimisation', 'Cart Abandonment Recovery', 'Upsell & Cross-sell', 'GA4 + Meta CAPI', '3DS Authentication', 'PCI Compliance', 'Server-side Tracking']
    },

    'wordpress': {
        slug: 'wordpress', name: 'Custom WordPress Website', badgeLabel: 'WordPress',
        heroPre: 'WordPress that', heroTitleAccent: 'performs',
        heroSub: 'Bespoke WordPress sites that load fast, stay secure, and let your content team move at full speed. No bloated themes — just custom-tailored craftsmanship.',
        cardLabel: 'WORDPRESS', cardMetric: '95+', cardMetricSub: 'Lighthouse score across our WP builds',
        cardTags: ['ACF', 'Gutenberg', 'Headless WP', 'PHP'],
        color: '#2563eb', colorLight: '#dbeafe',
        stats: [
            { num: '300+', label: 'WordPress Sites Built' },
            { num: '95+', label: 'Avg Lighthouse Score' },
            { num: '1.2s', label: 'Avg Load Time' },
            { num: '12yr', label: 'WP Experience' },
            { num: '0', label: 'Bloat Plugins' }
        ],
        subservices: [
            { icon: '🎨', title: 'Custom Theme Development', desc: 'Bespoke WordPress themes coded from scratch in PHP + modern JS — no Elementor, no Divi, just clean, maintainable code.', tags: ['PHP', 'SCSS', 'Gutenberg', 'Twig'] },
            { icon: '⚡', title: 'Headless WordPress', desc: 'WordPress as a CMS, Next.js as the frontend. Get the best of both worlds: WP authoring, blazing-fast Jamstack delivery.', tags: ['Next.js', 'GraphQL', 'WPGraphQL', 'Vercel'] },
            { icon: '🧩', title: 'ACF Custom Fields', desc: 'Advanced Custom Fields setups that give your team total control without touching code. Flexible content blocks, repeaters, and options pages.', tags: ['ACF Pro', 'Flexible Content', 'Repeater', 'Blocks'] },
            { icon: '🛒', title: 'WooCommerce Builds', desc: 'Custom WooCommerce stores with bespoke product types, checkout, and subscription flows tailored to your business.', tags: ['WooCommerce', 'Subscriptions', 'Stripe', 'Custom'] },
            { icon: '🚀', title: 'Performance Optimisation', desc: 'Existing WP site slow? We diagnose and fix — server tuning, image optimisation, CDN setup, database cleanup, and caching strategy.', tags: ['WP Rocket', 'Cloudflare', 'LiteSpeed', 'MySQL'] },
            { icon: '🔒', title: 'Security & Hardening', desc: 'Lock down your WordPress with 2FA, malware scanning, login throttling, automated backups, and quarterly security audits.', tags: ['Wordfence', 'iThemes', 'SSL', 'Backups'] }
        ],
        process: [
            { icon: '📋', title: 'Plan & Wireframe', desc: 'Sitemap, content modelling, and ACF field architecture before design.' },
            { icon: '🎨', title: 'Design', desc: 'Custom Figma designs — mobile-first, accessible, on-brand.' },
            { icon: '🏗️', title: 'Build', desc: 'Custom theme, ACF blocks, perf optimisation, and content migration.' },
            { icon: '🚀', title: 'Launch', desc: 'Zero-downtime deploy, 301s, monitoring, and 6 months of support.' }
        ],
        features: [
            { icon: '⚡', color: '#dbeafe', iconColor: '#2563eb', title: 'Lightning Fast', desc: 'Sub-1.5s load times even on Page Builders — we tune everything.' },
            { icon: '🧱', color: '#fef3c7', iconColor: '#d97706', title: 'Block-Based Editing', desc: 'Custom Gutenberg blocks your content team will actually love using.' },
            { icon: '🔍', color: '#dcfce7', iconColor: '#16a34a', title: 'SEO Ready', desc: 'Yoast/RankMath wired in, schema markup, semantic HTML out the box.' },
            { icon: '🔄', color: '#ede9fe', iconColor: '#7c3aed', title: 'Multilingual', desc: 'WPML, Polylang, or TranslatePress integrations — global by default.' },
            { icon: '🛡️', color: '#fce7f3', iconColor: '#db2777', title: 'Security Hardened', desc: '2FA, malware scans, brute-force protection, automated backups.' },
            { icon: '📦', color: '#f0fdf4', iconColor: '#15803d', title: 'Easy to Manage', desc: 'Custom admin dashboards your non-technical team can navigate solo.' }
        ],
        tech: ['WordPress', 'PHP', 'ACF Pro', 'Gutenberg', 'WooCommerce', 'Next.js', 'WPGraphQL', 'Tailwind', 'MySQL', 'Cloudflare', 'WP Rocket', 'Yoast'],
        cases: [
            { title: 'Aurora Magazine', cat: 'Editorial WP', result: '40M monthly pageviews', color1: '#0c4a6e', color2: '#2563eb' },
            { title: 'Studio Mira Agency', cat: 'Headless WP', result: '0.6s page load average', color1: '#1c1917', color2: '#d97706' },
            { title: 'Verde Foundation', cat: 'Non-profit WP', result: '+250% donation forms filled', color1: '#064e3b', color2: '#059669' },
            { title: 'Lumen Real Estate', cat: 'Custom Theme', result: '1,200+ listings managed', color1: '#4c1d95', color2: '#7c3aed' }
        ],
        pricing: [
            { plan: 'Starter', price: '$3,999', period: 'one-time', desc: 'A clean custom WP site for small businesses.', features: ['Up to 8 pages', 'Custom theme', 'ACF blocks', 'SEO basics', '3 months support'] },
            { plan: 'Pro', price: '$9,999', period: 'one-time', desc: 'Full custom WP build with advanced features.', features: ['Unlimited pages', 'Headless option', 'Custom Gutenberg blocks', 'Multilingual ready', 'Performance tuning', '6 months support'], popular: true },
            { plan: 'Enterprise', price: 'Custom', period: 'tailored', desc: 'Multi-site, large-scale WP networks.', features: ['WP Multisite', 'Custom plugins', 'Editorial workflows', 'SLA & uptime', 'Quarterly audits', 'Dedicated team'] }
        ],
        faq: [
            { q: 'Why custom WP instead of a page builder?', a: 'Page builders like Elementor or Divi add 200-400KB of bloat, slow your site, and create maintenance nightmares. Our custom themes are 5-10x lighter and easier to maintain long-term.' },
            { q: 'Can I edit content myself?', a: 'Yes. We build custom Gutenberg blocks and ACF flexible content fields so your team can update everything visually — no code required.' },
            { q: 'Do you offer ongoing maintenance?', a: 'Yes — we offer monthly maintenance plans starting at $299/month covering updates, security, backups, and minor tweaks.' },
            { q: 'Can you migrate my existing WP site?', a: 'Absolutely. We handle full migrations from any host, plus theme rebuilds, content cleanup, and SEO preservation.' },
            { q: 'How long does a project take?', a: 'Starter sites: 3-4 weeks. Pro builds: 6-10 weeks. Enterprise networks: 12+ weeks.' }
        ],
        marquee1: ['WordPress', 'PHP 8', 'ACF Pro', 'Gutenberg', 'WPGraphQL', 'WooCommerce', 'Headless WP', 'Next.js', 'Tailwind'],
        marquee2: ['Custom Themes', 'Block Patterns', 'Multilingual', 'WP Multisite', 'Editorial Workflow', 'Performance Tuning', 'Security Hardening']
    },

    'saas': {
        slug: 'saas', name: 'SaaS Product Development', badgeLabel: 'SaaS Products',
        heroPre: 'SaaS platforms built to', heroTitleAccent: 'scale',
        heroSub: 'We architect, build, and launch subscription software products — from MVP to enterprise grade — with all the infrastructure you need to grow.',
        cardLabel: 'SAAS PLATFORM', cardMetric: '$2.4M', cardMetricSub: 'ARR reached by our SaaS clients',
        cardTags: ['Multi-tenant', 'Stripe', 'Auth', 'Analytics'],
        color: '#059669', colorLight: '#dcfce7',
        stats: [
            { num: '80+', label: 'SaaS Products Shipped' },
            { num: '$2.4M', label: 'Combined Client ARR' },
            { num: '99.9%', label: 'Uptime Guarantee' },
            { num: '14wk', label: 'Avg MVP Timeline' },
            { num: '40%', label: 'Avg Churn Reduction' }
        ],
        subservices: [
            { icon: '🏗️', title: 'SaaS Architecture & Planning', desc: 'Multi-tenant database design, feature flagging, subscription tiers, and billing architecture. We plan for scale before we write code.', tags: ['Architecture', 'Multi-tenant', 'Feature Flags', 'Billing'] },
            { icon: '💳', title: 'Subscription & Billing', desc: 'Stripe integration with proration, metered billing, free trials, coupon codes, and a self-serve billing portal.', tags: ['Stripe', 'Billing', 'Invoicing', 'Webhooks'] },
            { icon: '🔐', title: 'Authentication & SSO', desc: 'Secure multi-user auth with SSO (Google, GitHub, SAML), role-based access control, MFA, and audit logs.', tags: ['SSO', 'RBAC', 'MFA', 'SAML'] },
            { icon: '📊', title: 'In-App Analytics', desc: 'Usage tracking, feature adoption metrics, and customer health scores — all the data you need to reduce churn.', tags: ['Mixpanel', 'Amplitude', 'PostHog', 'Custom'] },
            { icon: '🔗', title: 'Integrations & Webhooks', desc: 'Native integrations with Zapier, Slack, HubSpot, plus a custom webhook system for any workflow.', tags: ['Zapier', 'Webhooks', 'OAuth', 'REST API'] },
            { icon: '📨', title: 'Onboarding & Email', desc: 'Welcome sequences, feature announcement emails, in-app tours, and NPS surveys.', tags: ['Onboarding', 'Email', 'In-app Tours', 'NPS'] }
        ],
        process: [
            { icon: '📐', title: 'Product Architecture', desc: 'Map features, choose stack, and design the data model.' },
            { icon: '🧱', title: 'Core Infrastructure', desc: 'Auth, billing, multi-tenancy, and CI/CD before features.' },
            { icon: '🔄', title: 'Iterative Build', desc: 'Weekly sprints, beta users testing, and continuous refinement.' },
            { icon: '📈', title: 'Launch & Grow', desc: 'Public launch + ongoing iteration toward product-market fit.' }
        ],
        features: [
            { icon: '🏢', color: '#fef3c7', iconColor: '#d97706', title: 'Multi-tenant Ready', desc: 'Proper tenant isolation, data separation, and per-tenant customisation.' },
            { icon: '💳', color: '#dbeafe', iconColor: '#2563eb', title: 'Billing Automated', desc: 'Stripe handles trials, upgrades, downgrades, and dunning recovery.' },
            { icon: '📊', color: '#dcfce7', iconColor: '#16a34a', title: 'Analytics First', desc: 'Product analytics and business metrics dashboards built-in.' },
            { icon: '🔌', color: '#ede9fe', iconColor: '#7c3aed', title: 'Integration-Ready', desc: 'Webhook system and public API so your product fits any workflow.' },
            { icon: '🛡️', color: '#fce7f3', iconColor: '#db2777', title: 'Enterprise Auth', desc: 'SSO, SAML, SCIM provisioning, and audit logs.' },
            { icon: '📧', color: '#f0fdf4', iconColor: '#15803d', title: 'Growth Loops', desc: 'Onboarding nudges, feature adoption flows, churn prevention.' }
        ],
        tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'Stripe', 'Auth0', 'AWS', 'Docker', 'Kubernetes', 'TypeScript', 'Prisma', 'Mixpanel'],
        cases: [
            { title: 'Flowly — Workflow Automation', cat: 'SaaS Platform', result: '10K customers in 8 months', color1: '#0c4a6e', color2: '#0d9488' },
            { title: 'NexMetrics — Analytics SaaS', cat: 'Data Platform', result: '$1.2M ARR at launch', color1: '#4c1d95', color2: '#7c3aed' },
            { title: 'FormFlow — No-code Forms', cat: 'SaaS Tool', result: '40% lower churn YoY', color1: '#064e3b', color2: '#059669' },
            { title: 'Staffr — HR Platform', cat: 'Enterprise SaaS', result: '300 enterprise accounts', color1: '#1c1917', color2: '#d97706' }
        ],
        pricing: [
            { plan: 'MVP', price: '$18,999', period: 'one-time', desc: 'Get to market fast with a production-ready SaaS MVP.', features: ['Core feature set', 'Auth & user management', 'Stripe billing', 'Basic admin panel', 'CI/CD pipeline', '3 months support'] },
            { plan: 'Growth', price: '$42,999', period: 'one-time', desc: 'Full SaaS platform built for scale and enterprise readiness.', features: ['All MVP features', 'Multi-tenant architecture', 'SSO & SAML', 'Analytics dashboard', 'Webhook system', 'API docs', '6 months support'], popular: true },
            { plan: 'Enterprise', price: 'Custom', period: 'tailored', desc: 'Dedicated team for complex, high-scale platforms.', features: ['Dedicated engineers', 'Custom architecture review', 'White-label options', 'SLA guarantee', 'Security audits', '24/7 support'] }
        ],
        faq: [
            { q: 'What makes a SaaS project different?', a: 'Multi-tenancy, subscription billing, self-serve onboarding, and growth features like analytics and integrations require a different architecture from day one.' },
            { q: 'How do you handle billing?', a: 'Full Stripe integration: trials, plans, upgrades, prorations, billing portal, and failed payment recovery flows.' },
            { q: 'Can you take over an existing SaaS?', a: 'Yes. We frequently take over existing codebases for new features, performance improvements, or refactors.' },
            { q: 'Do you build the marketing site too?', a: 'We can — and we usually recommend it for unified design consistency across product, docs, and marketing.' }
        ],
        marquee1: ['Multi-tenancy', 'Stripe Billing', 'Auth0', 'SSO', 'RBAC', 'Webhooks', 'Zapier', 'Feature Flags', 'Onboarding'],
        marquee2: ['Subscription Billing', 'Trial Management', 'Usage Metering', 'Customer Portal', 'Audit Logs', 'SCIM', 'SAML']
    },
    'cloud': {
        slug: 'cloud',
        name: 'Cloud & DevOps',
        badgeLabel: 'Cloud',
        heroPre: 'Infrastructure that',
        heroTitleAccent: 'scales effortlessly',
        heroSub: 'We design, build, and manage cloud infrastructure that is secure, scalable, and cost-efficient — from startup MVPs to enterprise systems.',
        cardLabel: 'CLOUD',
        cardMetric: '99.99%',
        cardMetricSub: 'Uptime across deployments',
        cardTags: ['AWS', 'CI/CD', 'Docker', 'K8s'],
        color: '#16a34a',
        colorLight: '#dcfce7',
        stats: [
            { num: '200+', label: 'Deployments Managed' },
            { num: '99.99%', label: 'Uptime' },
            { num: '60%', label: 'Cost Reduction Avg' },
            { num: '5min', label: 'Deploy Time' },
            { num: '24/7', label: 'Monitoring' }
        ],
        subservices: [
            { icon: '☁️', title: 'Cloud Architecture', desc: 'Design scalable and fault-tolerant cloud systems on AWS, GCP, or Azure.', tags: ['AWS', 'GCP', 'Azure', 'VPC'] },
            { icon: '🔄', title: 'CI/CD Pipelines', desc: 'Automate builds, tests, and deployments with modern CI/CD workflows.', tags: ['GitHub Actions', 'GitLab CI', 'Jenkins', 'Pipelines'] },
            { icon: '🐳', title: 'Docker & Containers', desc: 'Containerize applications for consistency across dev, staging, and production.', tags: ['Docker', 'Compose', 'Images', 'Registry'] },
            { icon: '⚙️', title: 'Kubernetes', desc: 'Orchestrate containers at scale with resilient Kubernetes clusters.', tags: ['K8s', 'Helm', 'Scaling', 'Ingress'] },
            { icon: '📊', title: 'Monitoring & Logging', desc: 'Full observability stack with alerts, logs, and performance tracking.', tags: ['Prometheus', 'Grafana', 'ELK', 'Alerts'] },
            { icon: '💸', title: 'Cost Optimization', desc: 'Reduce cloud spend with smart resource allocation and autoscaling.', tags: ['Autoscale', 'Reserved', 'Spot', 'Billing'] }
        ],
        process: [
            { icon: '📋', title: 'Assess', desc: 'Audit current infrastructure and identify gaps.' },
            { icon: '🏗️', title: 'Design', desc: 'Plan scalable, secure architecture.' },
            { icon: '⚙️', title: 'Implement', desc: 'Deploy infrastructure and pipelines.' },
            { icon: '📈', title: 'Optimize', desc: 'Monitor, improve, and reduce costs continuously.' }
        ],
        features: [
            { icon: '⚡', color: '#dcfce7', iconColor: '#16a34a', title: 'High Performance', desc: 'Optimized infrastructure for speed and reliability.' },
            { icon: '🔒', color: '#fce7f3', iconColor: '#db2777', title: 'Secure by Design', desc: 'IAM, VPCs, encryption, and best practices.' },
            { icon: '📊', color: '#dbeafe', iconColor: '#2563eb', title: 'Full Observability', desc: 'Metrics, logs, and alerts in one place.' },
            { icon: '🔄', color: '#ede9fe', iconColor: '#7c3aed', title: 'Auto Scaling', desc: 'Handle traffic spikes without downtime.' },
            { icon: '💸', color: '#fef3c7', iconColor: '#d97706', title: 'Cost Efficient', desc: 'Minimize waste and optimize usage.' },
            { icon: '🚀', color: '#f0fdf4', iconColor: '#15803d', title: 'Fast Deployments', desc: 'Ship updates in minutes with CI/CD.' }
        ],
        tech: ['AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'Ansible', 'NGINX', 'Prometheus', 'Grafana'],
        cases: [
            { title: 'SaaS Platform', cat: 'Cloud Infra', result: 'Scaled to 1M users', color1: '#064e3b', color2: '#16a34a' },
            { title: 'E-commerce', cat: 'DevOps', result: 'Zero downtime deploys', color1: '#1c1917', color2: '#2563eb' },
            { title: 'Fintech', cat: 'Security', result: 'ISO-compliant infra', color1: '#4c1d95', color2: '#7c3aed' }
        ],
        pricing: [
            { plan: 'Starter', price: '$2,999', period: 'one-time', desc: 'Basic cloud setup for small apps.', features: ['Single environment', 'CI/CD setup', 'Monitoring basics'] },
            { plan: 'Pro', price: '$7,999', period: 'one-time', desc: 'Advanced scalable infrastructure.', features: ['Multi-env setup', 'Kubernetes', 'Full CI/CD', 'Monitoring'], popular: true },
            { plan: 'Enterprise', price: 'Custom', period: 'tailored', desc: 'Large-scale cloud systems.', features: ['Multi-region', 'High availability', 'Security audits', '24/7 support'] }
        ],
        faq: [
            { q: 'Which cloud do you support?', a: 'AWS, Google Cloud, and Azure.' },
            { q: 'Do you manage infrastructure?', a: 'Yes — we offer ongoing DevOps support and monitoring.' },
            { q: 'Can you reduce my cloud bill?', a: 'Yes — we typically reduce costs by 30–60%.' }
        ],
        marquee1: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform'],
        marquee2: ['Monitoring', 'Scaling', 'Security', 'Automation', 'Cloud Infra']
    },
    'consultation': {
        slug: 'consultation',
        name: 'Technical Consultation',
        badgeLabel: 'Consulting',
        heroPre: 'Expert guidance that',
        heroTitleAccent: 'delivers clarity',
        heroSub: 'Get senior-level technical insight to validate ideas, fix bottlenecks, and architect scalable systems — before you waste time or budget.',
        cardLabel: 'CONSULTING',
        cardMetric: '500+',
        cardMetricSub: 'Hours of advisory delivered',
        cardTags: ['Architecture', 'Scaling', 'Audits', 'CTO Support'],
        color: '#d97706',
        colorLight: '#fef3c7',
        stats: [
            { num: '120+', label: 'Projects Advised' },
            { num: '10yr', label: 'Industry Experience' },
            { num: '50+', label: 'Tech Stacks Covered' },
            { num: '95%', label: 'Client Retention' },
            { num: '24h', label: 'Response Time' }
        ],
        subservices: [
            { icon: '🧠', title: 'Architecture Planning', desc: 'Design scalable system architectures tailored to your product, traffic, and long-term growth goals.', tags: ['Microservices', 'Monolith', 'APIs', 'System Design'] },
            { icon: '🔍', title: 'Code & Tech Audits', desc: 'Deep dive into your codebase and infrastructure to identify bottlenecks, risks, and performance issues.', tags: ['Code Review', 'Security', 'Performance', 'Best Practices'] },
            { icon: '📈', title: 'Scaling Strategy', desc: 'Plan for growth with caching layers, DB optimization, and horizontal scaling approaches.', tags: ['Redis', 'Sharding', 'Load Balancing', 'Queues'] },
            { icon: '🧩', title: 'Stack Selection', desc: 'Choose the right technologies based on your business model, team, and scalability needs.', tags: ['Frontend', 'Backend', 'DB', 'Infra'] },
            { icon: '🧑‍💼', title: 'Fractional CTO', desc: 'Ongoing strategic guidance for startups needing senior technical leadership without full-time cost.', tags: ['Leadership', 'Hiring', 'Roadmap', 'Strategy'] },
            { icon: '⚠️', title: 'Rescue Projects', desc: 'Fix failing or stalled projects with a clear recovery roadmap and execution plan.', tags: ['Debugging', 'Refactor', 'Stability', 'Recovery'] }
        ],
        process: [
            { icon: '📋', title: 'Discovery', desc: 'Understand your product, goals, and current technical challenges.' },
            { icon: '🔍', title: 'Audit', desc: 'Analyze code, infrastructure, and workflows.' },
            { icon: '🧠', title: 'Strategy', desc: 'Deliver actionable recommendations and roadmap.' },
            { icon: '🚀', title: 'Support', desc: 'Optional ongoing advisory and implementation guidance.' }
        ],
        features: [
            { icon: '⚡', color: '#fef3c7', iconColor: '#d97706', title: 'Senior Expertise', desc: 'Work directly with experienced engineers — no juniors.' },
            { icon: '🎯', color: '#dcfce7', iconColor: '#16a34a', title: 'Actionable Advice', desc: 'No fluff — clear, practical steps you can execute immediately.' },
            { icon: '🔍', color: '#ede9fe', iconColor: '#7c3aed', title: 'Deep Analysis', desc: 'We go beyond surface-level audits into real bottlenecks.' },
            { icon: '📊', color: '#dbeafe', iconColor: '#2563eb', title: 'Data-Driven', desc: 'Recommendations backed by metrics and performance data.' },
            { icon: '🔄', color: '#fce7f3', iconColor: '#db2777', title: 'Flexible Engagement', desc: 'Hourly, project-based, or retainer models.' },
            { icon: '🛡️', color: '#f0fdf4', iconColor: '#15803d', title: 'Risk Reduction', desc: 'Avoid costly mistakes early in your product lifecycle.' }
        ],
        tech: ['AWS', 'GCP', 'Azure', 'Node.js', 'Python', 'Docker', 'Kubernetes', 'PostgreSQL', 'Redis'],
        cases: [
            { title: 'Fintech SaaS', cat: 'Scaling Strategy', result: 'Handled 10x traffic growth', color1: '#1e293b', color2: '#d97706' },
            { title: 'Health Platform', cat: 'Architecture', result: 'Reduced infra cost by 40%', color1: '#064e3b', color2: '#16a34a' },
            { title: 'Startup MVP', cat: 'Stack Selection', result: 'Launched in 6 weeks', color1: '#1c1917', color2: '#7c3aed' }
        ],
        pricing: [
            { plan: 'Hourly', price: '$150', period: '/hour', desc: 'On-demand expert consultation.', features: ['Architecture advice', 'Code review', 'Tech decisions'] },
            { plan: 'Retainer', price: '$2,000', period: '/month', desc: 'Ongoing advisory support.', features: ['Priority access', 'Weekly calls', 'Slack support'], popular: true },
            { plan: 'Project', price: 'Custom', period: 'tailored', desc: 'End-to-end consulting engagement.', features: ['Full audit', 'Roadmap', 'Implementation guidance'] }
        ],
        faq: [
            { q: 'Who is this for?', a: 'Startups, agencies, and enterprises needing expert technical direction.' },
            { q: 'Do you work with existing teams?', a: 'Yes — we collaborate with your developers and stakeholders.' },
            { q: 'Can you help choose tech stack?', a: 'Absolutely — we guide you based on scalability, budget, and team.' }
        ],
        marquee1: ['Architecture', 'Scaling', 'Audits', 'CTO', 'Strategy'],
        marquee2: ['Code Review', 'Performance', 'Security', 'Tech Stack', 'Planning']
    },

    'erp': {
        slug: 'erp', name: 'ERP Solutions', badgeLabel: 'ERP Solutions',
        heroPre: 'ERP that runs your', heroTitleAccent: 'business',
        heroSub: 'Custom Enterprise Resource Planning systems unifying inventory, finance, HR, manufacturing, and operations into one source of truth.',
        cardLabel: 'ERP SYSTEM', cardMetric: '-35%', cardMetricSub: 'Average operational cost reduction',
        cardTags: ['Inventory', 'Finance', 'HR', 'Manufacturing'],
        color: '#4338ca', colorLight: '#e0e7ff',
        stats: [
            { num: '25+', label: 'ERP Implementations' },
            { num: '-35%', label: 'Avg Cost Reduction' },
            { num: '10x', label: 'Faster Reporting' },
            { num: '99.9%', label: 'Uptime SLA' },
            { num: '500+', label: 'Concurrent Users' }
        ],
        subservices: [
            { icon: '📦', title: 'Inventory & Warehouse', desc: 'Real-time stock tracking across multiple locations, barcode scanning, low-stock alerts, and automated POs.', tags: ['Multi-warehouse', 'Barcode', 'POs', 'Stock'] },
            { icon: '💰', title: 'Finance & Accounting', desc: 'GL, AP, AR, multi-currency, tax engines, and consolidated financial reports — audit-trail ready.', tags: ['GL', 'AP/AR', 'Multi-currency', 'Tax'] },
            { icon: '👥', title: 'HR & Payroll', desc: 'Employee records, time tracking, leave management, payroll runs, and performance reviews — all integrated.', tags: ['Payroll', 'Time Tracking', 'Leave', 'Reviews'] },
            { icon: '🏭', title: 'Manufacturing & MRP', desc: 'BOMs, work orders, production scheduling, capacity planning, and shop-floor control for makers.', tags: ['BOM', 'MRP', 'Work Orders', 'Scheduling'] },
            { icon: '📊', title: 'Business Intelligence', desc: 'Executive dashboards, custom reports, KPI tracking, and predictive analytics across all modules.', tags: ['Dashboards', 'BI', 'KPIs', 'Predictive'] },
            { icon: '🔗', title: 'Integrations', desc: 'Connect to e-commerce, banks, suppliers, and government tax portals via APIs and EDI.', tags: ['EDI', 'Banks', 'APIs', 'Tax Filing'] }
        ],
        process: [
            { icon: '🔍', title: 'Audit & Discovery', desc: 'Map every process, pain point, and data flow.' },
            { icon: '📐', title: 'Architecture', desc: 'Modular design — start with priorities, expand later.' },
            { icon: '🛠️', title: 'Phased Rollout', desc: 'Module-by-module deployment with parallel running.' },
            { icon: '📈', title: 'Optimise & Scale', desc: 'Training, optimisation, and continuous improvement.' }
        ],
        features: [
            { icon: '🔄', color: '#e0e7ff', iconColor: '#4338ca', title: 'Real-time Sync', desc: 'Every module updates live — no batch jobs, no stale data.' },
            { icon: '🌍', color: '#dbeafe', iconColor: '#2563eb', title: 'Multi-entity', desc: 'Multiple companies, currencies, languages from one platform.' },
            { icon: '🔒', color: '#fce7f3', iconColor: '#db2777', title: 'Role-Based Access', desc: 'Granular permissions per module, field, and record.' },
            { icon: '📱', color: '#dcfce7', iconColor: '#16a34a', title: 'Mobile Ready', desc: 'iOS/Android apps for field staff, sales, and warehouse teams.' },
            { icon: '⚡', color: '#fef3c7', iconColor: '#d97706', title: 'Lightning Fast', desc: 'Optimised queries handle millions of records without lag.' },
            { icon: '🎓', color: '#f0fdf4', iconColor: '#15803d', title: 'Easy Training', desc: 'Intuitive UI + onboarding tours = team adoption in days.' }
        ],
        tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'TypeScript', 'Prisma', 'Docker', 'AWS', 'Apache Kafka', 'Kubernetes', 'Tailwind', 'Recharts'],
        cases: [
            { title: 'Verde Manufacturing ERP', cat: 'Manufacturing', result: '-35% operational costs', color1: '#0c4a6e', color2: '#4338ca' },
            { title: 'Aurora Retail Chain', cat: 'Multi-store ERP', result: '40 stores unified', color1: '#1c1917', color2: '#d97706' },
            { title: 'GreenLogistics ERP', cat: 'Logistics', result: '10x faster reporting', color1: '#064e3b', color2: '#059669' },
            { title: 'Lumen Healthcare ERP', cat: 'Healthcare', result: 'HIPAA + 12 hospitals', color1: '#4c1d95', color2: '#7c3aed' }
        ],
        pricing: [
            { plan: 'Modular', price: '$24,999', period: 'one-time', desc: 'Start with the modules you need most.', features: ['Up to 3 modules', 'Up to 25 users', 'Cloud hosted', 'Standard reports', '3 months support'] },
            { plan: 'Full Suite', price: '$74,999', period: 'one-time', desc: 'Complete ERP — every department covered.', features: ['All modules', 'Unlimited users', 'Custom integrations', 'Custom reports', 'Mobile apps', '12 months support'], popular: true },
            { plan: 'Enterprise', price: 'Custom', period: 'tailored', desc: 'Global, multi-entity, mission-critical ERPs.', features: ['Multi-entity', 'Custom modules', 'SLA & DR', 'Dedicated team', 'On-prem option', '24/7 support'] }
        ],
        faq: [
            { q: 'Should I build custom or use SAP/NetSuite?', a: 'Off-the-shelf ERPs (SAP, NetSuite, Odoo) cost $250K-$2M and force you to fit their workflow. Custom ERPs cost less, fit your process, and you own the code. We can advise based on your size and complexity.' },
            { q: 'How long does ERP implementation take?', a: 'Modular: 3-5 months. Full suite: 9-15 months. We deploy in phases so you get value fast.' },
            { q: 'Can you migrate from existing ERP?', a: 'Yes — we\'ve migrated from QuickBooks, Sage, Tally, SAP B1, NetSuite, and homegrown spreadsheets with full data integrity.' },
            { q: 'What about training my team?', a: 'Included. We offer role-based training, video walkthroughs, written docs, and 90-day post-launch hand-holding.' }
        ],
        marquee1: ['Inventory Management', 'Finance & Accounting', 'HR & Payroll', 'Manufacturing', 'Business Intelligence', 'Multi-entity', 'Multi-currency'],
        marquee2: ['SAP Migration', 'NetSuite Migration', 'EDI Integration', 'Tax Filing', 'Audit Trail', 'Real-time Sync', 'Predictive Analytics']
    },

};

/* -------- DEFAULT FALLBACK -------- */
window.DEFAULT_SERVICE = window.SERVICES.ecommerce;
