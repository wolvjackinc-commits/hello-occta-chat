export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideFAQ {
  question: string;
  answer: string;
}

export interface GuideHowToStep {
  name: string;
  text: string;
}

export interface GuideHowTo {
  name: string;
  description: string;
  totalTime?: string; // ISO 8601 duration, e.g. "PT15M"
  steps: GuideHowToStep[];
}

export interface Guide {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  keywords: string;
  category: 'broadband' | 'home-phone' | 'sim';
  categoryLabel: string;
  intro: string;
  sections: GuideSection[];
  faqs: GuideFAQ[];
  howTo?: GuideHowTo;
  /** ISO date (YYYY-MM-DD). Used for Article datePublished/dateModified in JSON-LD. */
  datePublished?: string;
  dateModified?: string;
  ctaText: string;
  ctaLink: string;
  relatedSlugs: string[];
  /** Internal pages worth reading next (product page, address check, help). */
  links?: { label: string; to: string }[];
  /** External sources for the market or regulatory facts the guide states. */
  sources?: { label: string; url: string }[];
}

export const guides: Guide[] = [
  {
    slug: 'no-contract-broadband-uk',
    title: 'Flex 30 Broadband UK: 30-Day Rolling, No Fixed Minimum Term',
    metaTitle: 'No Contract Broadband UK: 30-Day Rolling Explained',
    description: 'No contract broadband explained: OCCTA Flex 30 is 30-day rolling with no fixed minimum term where available. See notice, exit charges and how to order.',
    keywords: 'Flex 30 broadband UK, rolling monthly broadband UK, flexible broadband, Price Lock 24, broadband eligibility',
    category: 'broadband',
    categoryLabel: 'Broadband',
    intro: 'Flex 30 is OCCTA’s 30-day rolling broadband option where available. It has no fixed minimum term and no remaining-month Early Termination Charge; normal notice is 30 days. Separately valid network cease or migration charges may still apply where lawful, actually incurred and disclosed.',
    sections: [
      {
        heading: 'What Is Flex 30 Broadband?',
        paragraphs: [
          'Flex 30 broadband — sometimes called no contract, rolling monthly or flexible broadband — means you pay month to month with no fixed minimum term. You can leave by giving 30 days’ notice, with no remaining-month Early Termination Charge.',
          'Fixed-term and rolling broadband solve different needs. OCCTA Flex 30 has no fixed minimum term and no remaining-month ETF; a separately valid network cease/migration charge may still apply where lawful, actually incurred and disclosed.',
        ],
      },
      {
        heading: 'Who Is It Best For?',
        paragraphs: ['Flex 30 may suit customers who prefer a 30-day rolling service with no fixed minimum term:'],
        bullets: [
          'Renters who move frequently and cannot commit to long contracts',
          'Students in short-term accommodation',
          'Anyone trialling a new provider before fully committing',
          'Households that want flexibility without surprise price rises',
          'Remote workers who may relocate at short notice',
        ],
      },
      {
        heading: 'How Much Does It Cost?',
        paragraphs: [
          'OCCTA Flex 30 headline pricing starts from £36.99 per month for the Essential public speed band where offered. Price Lock 24 headline pricing starts from £34.99. Final price, technology, address-specific speed information, setup and router choices are confirmed before acceptance.',
          'Compare the total monthly and one-off cost, term and any scheduled price change shown before sign-up. OCCTA contract version 2026.10.1 does not schedule CPI-, RPI-, inflation-linked or percentage-based rises on residential broadband.',
        ],
      },
      {
        heading: 'How to Get Started',
        paragraphs: [
          'Getting set up is straightforward. Check your postcode on our broadband page, choose a speed tier, and complete your order. Installation typically takes around 7 working days, and your router options are shown at checkout.',
        ],
      },
    ],
    faqs: [
      { question: 'Is Flex 30 broadband slower than Price Lock 24?', answer: 'Available speed depends on the address and underlying product, not simply the contract label. We confirm the address-specific estimate and contractual speed information before acceptance.' },
      { question: 'How do I leave Flex 30?', answer: 'Flex 30 normally uses 30 days’ notice and has no remaining-month Early Termination Charge. A separately valid network cease or migration charge may apply where lawful, actually incurred and disclosed. One Touch Switch rules apply where relevant.' },
      { question: 'Is there a setup fee?', answer: 'Setup from £0 where available during promotional periods. Check our broadband page for the latest offers.' },
      { question: 'Do I need to return the router?', answer: 'Yes, the router should be returned if you cancel within the first 12 months.' },
    ],
    ctaText: 'View Broadband Plans',
    ctaLink: '/broadband',
    relatedSlugs: ['cheap-broadband-uk', 'how-to-switch-broadband', 'broadband-for-students'],
  },
  {
    slug: 'cheap-broadband-uk',
    title: 'Cheap Broadband UK: How to Find Affordable Internet',
    metaTitle: 'Cheap Broadband UK — Affordable Internet Plans',
    description: 'Find genuinely cheap broadband in the UK without sacrificing speed or reliability. Compare what matters and avoid hidden costs.',
    keywords: 'cheap broadband UK, affordable broadband, budget broadband, cheapest internet UK, low cost broadband, best value broadband UK',
    category: 'broadband',
    categoryLabel: 'Broadband',
    intro: 'Searching for cheap broadband in the UK? With dozens of providers advertising low headline prices, it can be hard to spot genuine value. This guide cuts through the noise and explains what to look for.',
    sections: [
      {
        heading: 'What Makes Broadband "Cheap"?',
        paragraphs: [
          'The cheapest broadband is not always the one with the lowest headline price. Compare setup, equipment, scheduled price changes, minimum term and termination-related charges as well as the monthly subscription.',
          'A low headline price can still have a higher total cost once one-off charges, equipment and any scheduled pounds-and-pence price changes are included. Compare the total cost over the plan length.',
        ],
      },
      {
        heading: 'Hidden Costs to Watch For',
        paragraphs: ['Before signing up, check for these common traps:'],
        bullets: [
          'Scheduled price changes shown in pounds and pence for the specific tariff',
          'Router delivery or postage charges',
          'Early termination fees if you need to cancel',
          'Out-of-contract price hikes when your deal ends',
          'Premium line rental bundled in by default',
        ],
      },
      {
        heading: 'OCCTA: Transparent Pricing',
        paragraphs: [
          'OCCTA broadband headline pricing starts from £34.99 per month on Price Lock 24. Setup, router and any one-off charges depend on the order and are shown before acceptance. Contract version 2026.10.1 has no scheduled CPI-, RPI-, inflation-linked or percentage-based rise on residential broadband.' ,
          'We are a UK company with UK-based support. No call centres abroad, no endless hold music.',
        ],
      },
      {
        heading: 'Tips for Saving on Broadband',
        paragraphs: ['Here are practical steps to keep your broadband bill low:'],
        bullets: [
          'Choose only the speed you actually need — most households are fine on 80Mbps',
          'Avoid bundled TV packages if you use streaming services',
          'If flexibility matters, compare a rolling option such as Flex 30 with the cost and certainty of a fixed minimum term',
          'Add Digital Home Phone only if you use a landline regularly',
        ],
      },
    ],
    faqs: [
      { question: 'What does OCCTA broadband cost?', answer: 'OCCTA headline broadband pricing starts from £34.99 per month on Price Lock 24, with Flex 30 priced separately where offered. Public speed bands run up to 1000Mbps where available. We do not claim every address receives the headline speed or that OCCTA is always the cheapest provider.' },
      { question: 'Are all charges shown before I order?', answer: 'The applicable monthly and one-off charges for the order are shown before acceptance. Router, setup and equipment treatment depends on the selected service.' },
      { question: 'Is lower-priced broadband less reliable?', answer: 'Price alone does not determine reliability. Access technology, the address-specific line, supplier network, home Wi-Fi and support arrangements all matter.' },
    ],
    ctaText: 'See Our Plans',
    ctaLink: '/broadband',
    relatedSlugs: ['no-contract-broadband-uk', 'how-to-switch-broadband'],
  },
  {
    slug: 'how-to-switch-broadband',
    title: 'How to Switch Broadband Provider in the UK',
    metaTitle: 'How to Switch Broadband — Step by Step Guide',
    description: 'A step-by-step guide to switching broadband provider in the UK. Learn about the One Touch Switch process, what to expect, and how to avoid downtime.',
    keywords: 'switch broadband UK, change broadband provider, how to switch internet, One Touch Switch, broadband switching guide',
    category: 'broadband',
    categoryLabel: 'Broadband',
    intro: 'Switching broadband used to be a hassle, but the UK One Touch Switch process has made it much simpler. Here is a practical guide to changing provider with minimal disruption.',
    sections: [
      {
        heading: 'The One Touch Switch Process',
        paragraphs: [
          'Since April 2023, most UK broadband switches are handled through the One Touch Switch (OTS) system. You simply sign up with your new provider and they handle the switch with your old one — no need to contact your current provider separately.',
          'The process typically takes 10–14 working days from placing your order.',
        ],
      },
      {
        heading: 'Step-by-Step: How to Switch',
        paragraphs: ['Follow these steps for a smooth switch:'],
        bullets: [
          'Check your current contract — are you in a fixed term? If so, calculate any exit fees',
          'Choose your new provider and plan (check your postcode for availability)',
          'Place your order — your new provider contacts your old one automatically',
          'Wait for your activation date (usually 10–14 working days)',
          'Your old service stops and new service starts on the same day, minimising downtime',
        ],
      },
      {
        heading: 'Will I Lose Internet During the Switch?',
        paragraphs: [
          'In most cases, the switch happens on the same day so downtime is minimal — typically a few hours while the line is reconfigured. If you work from home, consider using mobile data as a backup on switch day.',
        ],
      },
      {
        heading: 'Switching to OCCTA',
        paragraphs: [
          'Switching to OCCTA is straightforward. Enter your postcode on our broadband page, choose a plan, and we handle the rest. Price Lock 24 has a 24-month minimum term; Flex 30 is 30-day rolling with no fixed minimum term and normally 30 days’ notice. The term, price and any charges for your address are shown before you accept.',
        ],
      },
    ],
    faqs: [
      { question: 'Do I need to cancel with my old provider?', answer: 'Where One Touch Switch applies, you normally start with the gaining provider rather than cancelling the broadband service separately. Follow the service-specific switching information you receive.' },
      { question: 'Will I keep my phone number?', answer: 'Number transfer is often possible but must be checked for the actual number and service. Do not treat it as confirmed until the order says so.' },
      { question: 'How long does switching take?', answer: 'Timing depends on the access technology, provider coordination, engineer requirements and network capacity. Use the provisional and confirmed dates supplied for your order.' },
      { question: 'What if I am still in contract?', answer: 'You can still switch, but your old provider may charge an early termination fee. Check your contract terms.' },
    ],
    howTo: {
      name: 'How to Switch Broadband Provider in the UK',
      description: 'Use the Ofcom One Touch Switch process to move UK broadband providers with minimal downtime.',
      totalTime: 'PT14D',
      steps: [
        { name: 'Check your current contract', text: 'Look up your existing broadband contract end date and any early termination charges before you commit to a switch.' },
        { name: 'Choose your new provider and plan', text: 'Enter your postcode with the new provider, pick a speed tier and confirm the plan you want.' },
        { name: 'Place your order', text: 'Complete signup with the new provider. Under One Touch Switch, they contact your old provider to arrange the switch on your behalf.' },
        { name: 'Wait for your activation date', text: 'You will receive a confirmed switch date, usually 10 to 14 working days after ordering.' },
        { name: 'Go live on switch day', text: 'On the agreed date your new service activates and the old one ends the same day, keeping downtime to a few hours or less.' },
      ],
    },
    ctaText: 'Switch to OCCTA',
    ctaLink: '/broadband',
    relatedSlugs: ['no-contract-broadband-uk', 'cheap-broadband-uk'],
  },
  {
    slug: 'digital-voice-uk',
    title: 'Digital Voice UK: What You Need to Know',
    metaTitle: 'Digital Voice UK — Home Phone Over Broadband',
    description: 'Everything you need to know about Digital Voice — the new way home phones work over broadband. How it works, what you need, and why the UK is switching.',
    keywords: 'digital voice UK, digital home phone, VoIP home phone, home phone broadband, landline over broadband, digital phone line',
    category: 'home-phone',
    categoryLabel: 'Home Phone',
    intro: 'Digital Voice is the new standard for home phones in the UK. Instead of using the old copper phone line, your calls travel over your broadband connection. Here is what that means for you.',
    sections: [
      {
        heading: 'How Does Digital Voice Work?',
        paragraphs: [
          'Digital Voice uses your broadband connection to make and receive phone calls. Your phone plugs into your broadband router rather than a wall socket. The technology is called VoIP (Voice over Internet Protocol) and it delivers clearer, more reliable calls than the old analogue system.',
          'You keep your existing phone number and can use your existing handset — just plug it into the phone port on your router.',
        ],
      },
      {
        heading: 'Why Is the UK Switching to Digital Voice?',
        paragraphs: [
          'The traditional copper phone network (PSTN) is being retired across the UK, and Openreach plans to finish the switch by 31 January 2027. Every provider — BT, Sky, TalkTalk, and others — is moving customers to digital phone lines. This is not optional; the old network is being physically switched off.',
          'Digital Voice offers better call quality, more features, and is cheaper to maintain than the ageing copper infrastructure.',
        ],
      },
      {
        heading: 'What Do I Need?',
        paragraphs: ['To use Digital Voice, you need:'],
        bullets: [
          'An active broadband connection (Digital Voice requires broadband to work)',
          'A compatible router or ATA where required; the order journey confirms whether equipment is supplied and any charge',
          'A standard home phone handset (most existing phones work)',
        ],
      },
      {
        heading: 'OCCTA Digital Home Phone',
        paragraphs: [
          'OCCTA Digital Voice may be added to eligible broadband services. Current monthly price, call allowance, equipment requirements, number-porting availability and any out-of-bundle charges are shown before acceptance.',
        ],
      },
    ],
    faqs: [
      { question: 'Can I keep my existing phone number?', answer: 'Yes. In most cases your number can be ported to your OCCTA Digital Home Phone service.' },
      { question: 'Does Digital Voice work during a power cut?', answer: 'No. Because Digital Voice uses your broadband router, it requires electricity. Keep a charged mobile phone for emergencies.' },
      { question: 'Can I use my existing phone handset?', answer: 'Yes. Most standard home phone handsets work by plugging into the phone port on your broadband router.' },
      { question: 'Is Digital Voice the same as VoIP?', answer: 'Yes. Digital Voice is the consumer-friendly name for VoIP (Voice over Internet Protocol) home phone services.' },
    ],
    ctaText: 'View Home Phone Plans',
    ctaLink: '/landline',
    relatedSlugs: ['pstn-switch-off-uk', 'no-contract-broadband-uk'],
  },
  {
    slug: 'pstn-switch-off-uk',
    title: 'PSTN Switch-Off UK: What Happens to Your Landline',
    metaTitle: 'UK PSTN Switch-Off — Copper Line Shutdown',
    description: 'The UK PSTN copper phone network is due to close by 31 January 2027. What it means for your home phone, what to do and how Digital Voice replaces it.',
    keywords: 'PSTN switch off UK, copper line shutdown, BT landline switch off, digital switchover UK, PSTN retirement, analogue phone shutdown',
    category: 'home-phone',
    categoryLabel: 'Home Phone',
    intro: 'The UK is switching off its traditional copper phone network, with Openreach planning to finish by 31 January 2027. If you still have a standard landline plugged into a wall socket, this change will affect you. Here is what you need to know and do.',
    sections: [
      {
        heading: 'What Is the PSTN Switch-Off?',
        paragraphs: [
          'PSTN stands for Public Switched Telephone Network — the copper-wire phone system that has served the UK since the 1800s. Openreach (the company that maintains the network) is retiring this infrastructure and replacing it with digital phone lines that run over broadband.',
          'This affects every UK household and business that uses a traditional landline.',
        ],
      },
      {
        heading: 'When Is It Happening?',
        paragraphs: [
          'The switch-off is being rolled out area by area. Openreach aims to complete the process by January 2027. Some areas have already been switched. Your provider should notify you before your area is affected.',
          'New connections on the old copper network stopped in September 2023. All new phone lines are now digital.',
        ],
      },
      {
        heading: 'What Do I Need to Do?',
        paragraphs: ['To prepare for the switch-off:'],
        bullets: [
          'Ensure you have a broadband connection (Digital Voice requires broadband)',
          'Check that your router has a phone port for plugging in your handset',
          'Contact your provider to arrange the switch, or move to a provider like OCCTA that offers Digital Voice',
          'Consider keeping a charged mobile phone as a backup during power cuts',
          'If you use a telecare alarm or monitored security system, check it is compatible with digital lines',
        ],
      },
      {
        heading: 'OCCTA Digital Home Phone',
        paragraphs: [
          'OCCTA Digital Voice is a broadband-based phone service where available. Current price, included features, compatible equipment and call tariff are shown in the order documents before acceptance.',
        ],
      },
    ],
    faqs: [
      { question: 'Will my landline stop working?', answer: 'Your traditional analogue landline will stop working when your area is switched off. You will need to move to a Digital Voice service that works over broadband.' },
      { question: 'What does Digital Voice cost?', answer: 'The current Digital Voice price and any call-plan or equipment charges are shown in the order journey and Contract Summary before acceptance.' },
      { question: 'What about my alarm system?', answer: 'Some older telecare and alarm systems that use the phone line may not work over digital. Check with your alarm provider for compatibility.' },
      { question: 'Can I keep my phone number?', answer: 'Yes. Number porting is available when you switch to Digital Voice.' },
    ],
    ctaText: 'Get Digital Home Phone',
    ctaLink: '/landline',
    relatedSlugs: ['digital-voice-uk', 'cheap-broadband-uk'],
  },
  {
    slug: 'cheap-sim-only-deals',
    title: 'Cheap SIM Only Deals UK: Best Budget Plans',
    metaTitle: 'Cheap SIM Only Deals UK — Budget Mobile Plans',
    description: 'How to find a cheap SIM only deal in the UK: choose the right data, network and term, and check price-rise and exit terms before you buy.',
    keywords: 'SIM only UK, budget SIM deals, mobile plans UK, 30 day SIM, 24 month SIM, SIM eligibility',
    category: 'sim',
    categoryLabel: 'SIM Plans',
    intro: 'Looking for a cheap SIM only deal in the UK? With so many options available, it is easy to overpay for data you do not use or get locked into a contract you do not need. Here is how to find genuine value.',
    sections: [
      {
        heading: 'What Is a SIM Only Deal?',
        paragraphs: [
          'A SIM only deal gives you a mobile plan — data, calls, and texts — without a handset. You use your existing phone and just swap in the new SIM card. Because there is no phone to pay off, SIM only deals are significantly cheaper than handset contracts.',
        ],
      },
      {
        heading: 'What to Look For',
        paragraphs: ['When comparing cheap SIM only deals, focus on these factors:'],
        bullets: [
          'Data allowance — choose based on your actual usage, not marketing hype',
          'Network coverage — check 5G and 4G coverage in your area',
          'Contract length — 30-day rolling gives you flexibility',
          'Hidden costs — some providers charge for EU roaming or limit tethering',
          'Credit checks — some providers do not require them, which is ideal if your credit history is limited',
        ],
      },
      {
        heading: 'How Much Data Do You Actually Need?',
        paragraphs: [
          'Most people overestimate their data needs. If you are mainly on Wi-Fi at home and work, 5–10GB is often enough. Heavy streaming or working on mobile might need 30GB+. Unlimited plans make sense if you tether regularly or have no home broadband.',
        ],
      },
      {
        heading: 'OCCTA SIM Plans',
        paragraphs: [
          'OCCTA SIM pricing and allowances are catalogue-driven. Selected 30-day and 24-month tariffs may be available on O2, Vodafone and EE. The live SIM page is the source of truth for price, data, calls/texts, roaming, eSIM/physical availability, price adjustments and early-termination terms.',
        ],
      },
    ],
    faqs: [
      { question: 'Do you carry out a credit or eligibility check?', answer: 'Any credit, identity or eligibility requirements depend on the selected tariff and current ordering process. The live SIM checkout and pre-contract information show what applies before you commit.' },
      { question: 'Can I keep my phone number?', answer: 'Yes. Request a PAC code from your current provider and we will port your number over, usually within one working day.' },
      { question: 'Is 5G included?', answer: 'Yes. All OCCTA SIM plans include 5G at no extra cost where coverage is available.' },
      { question: 'What happens if I use all my data?', answer: 'You can upgrade to a higher data plan at any time, effective from your next billing cycle.' },
    ],
    ctaText: 'View SIM Plans',
    ctaLink: '/sim',
    relatedSlugs: ['cheap-broadband-uk', 'no-contract-broadband-uk'],
  },
  {
    // Refreshed 17 Dec 2026 by the daily SEO job for the growing "gaming
    // broadband" / "broadband for gaming" searches: ping, jitter and packet
    // loss, cloud gaming, streaming upload, Wi-Fi, NAT and testing. Market facts
    // are sourced below; OCCTA facts were checked on the live site the same day
    // (/broadband, /broadband-for-gaming, /legal/network-management).
    slug: 'broadband-for-gaming',
    title: 'Best Broadband for Gaming UK: What You Need',
    metaTitle: 'Best Broadband for Gaming UK — Low Latency Guide',
    description: 'What broadband do you need for gaming? Ping, download and upload speeds and Wi-Fi explained, with figures from Ofcom, Xbox, PlayStation and Twitch.',
    keywords: 'broadband for gaming, gaming broadband, best broadband for gaming UK, broadband for gamers, best internet for gaming, low latency broadband, good ping for gaming, cloud gaming broadband',
    category: 'broadband',
    categoryLabel: 'Broadband',
    intro: 'Online games send surprisingly little data while you play. What decides whether a match feels smooth is latency (ping), how steady the connection is and your home Wi-Fi. Download speed matters most for installing games and updates and for everyone else using the connection at the same time, and upload speed matters if you stream. This guide explains what to look for, with figures from Ofcom, the console makers and Twitch, and how to check what your address can get.',
    sections: [
      {
        heading: 'The Short Answer',
        paragraphs: [
          'For most players, the best broadband for gaming is a stable, low-latency connection with enough download speed for the whole household, used over an Ethernet cable rather than Wi-Fi where possible. Full fibre usually has the lowest latency, but your router, your Wi-Fi and the distance to the game server matter as much as the package you buy.',
        ],
        bullets: [
          'Ping: under 50ms is a sensible target. Ofcom notes that some online gaming apps need a response time below 50ms.',
          'Download: playing online needs little bandwidth, but cloud gaming needs around 13–20Mbps per stream, and big game downloads finish sooner on faster plans.',
          'Upload: matters if you stream to Twitch or YouTube. Twitch suggests about 6Mbps for 1080p at 60 frames per second.',
          'Connection: plug in by Ethernet if you can; otherwise use 5GHz Wi-Fi close to the router.',
        ],
      },
      {
        heading: 'Ping, Jitter and Packet Loss Explained',
        paragraphs: [
          'Ping (latency) is the time data takes to reach the game server and come back, measured in milliseconds (ms). Lower is better: it is the delay between pressing a button and the server reacting.',
          'Jitter is how much ping varies from moment to moment. A connection that swings between 15ms and 80ms can feel worse than one that sits steadily at 30ms. Packet loss means some data never arrives, which shows up as rubber-banding, players jumping around or being disconnected.',
          'In Ofcom’s measurements of UK home broadband (March 2023), full fibre packages had the lowest latency, with median figures of 4.9ms to 7.3ms. Part-fibre (FTTC) packages were higher, at up to 12.5ms, and older ADSL2+ lines averaged around 24ms. These figures describe the broadband line itself. The ping you see in a game also depends on how far away that game’s server is, so a server in another country will always add delay.',
        ],
      },
      {
        heading: 'How Much Download Speed Do You Need for Gaming?',
        paragraphs: [
          'Playing an online match uses far less bandwidth than streaming video, so a modest connection can play most games. Speed starts to matter in three situations: cloud gaming, downloading games and updates, and other people using the connection while you play.',
        ],
        bullets: [
          'Cloud gaming: Xbox recommends at least 20Mbps for Xbox Cloud Gaming. For cloud streaming on PlayStation Portal, PlayStation lists 5Mbps as the minimum to start a session, 7Mbps for 720p and 13Mbps for 1080p.',
          'A busy household: Which? suggests 50–100Mbps for a home with 4K video streaming on one or two devices, online gaming and a few smart devices.',
          'Game downloads: a big game can be around 50GB. At the top of each OCCTA speed band, simple maths gives roughly 1 hour 23 minutes at 80Mbps, 20 minutes at 330Mbps, 12 minutes at 550Mbps and under 7 minutes at 1000Mbps. Real downloads are usually slower, because they also depend on the game’s download servers, your Wi-Fi and your console or PC.',
        ],
      },
      {
        heading: 'Upload Speed: Streaming, Voice Chat and Clips',
        paragraphs: [
          'Upload speed is what you send: your game inputs, voice chat and any live stream or clip you upload. Gameplay and chat use little, but live streaming uses a lot. Twitch’s broadcasting guidelines suggest a bitrate of about 6,000kbps (6Mbps) for 1080p at 60 frames per second and about 4,500kbps for 720p at 60. Leave headroom above that for the game itself, voice chat and anyone else in the house.',
          'Full fibre usually uploads much faster than part-fibre lines, which Which? notes makes gaming and sharing online easier. On most home full-fibre plans, though, upload is still well below download: for example, Openreach’s older 220Mbps and 330Mbps full-fibre tiers uploaded at 20Mbps and 30Mbps. If you stream, check the upload estimate for your address before you order.',
        ],
      },
      {
        heading: 'Full Fibre or Part Fibre for Gaming?',
        paragraphs: [
          'Full fibre (FTTP) runs fibre all the way to your home. Part fibre (FTTC) uses fibre to the street cabinet and copper for the last stretch. Full fibre had the lowest latency in Ofcom’s tests and offers higher speeds in both directions, so it is the better choice for gaming where it is available.',
          'A well set-up part-fibre connection can still game well. The latency gap in Ofcom’s figures is a few milliseconds, which is small compared with the delay a weak Wi-Fi signal or a distant server can add.',
          'An address check shows which technology your home can get before you order. OCCTA’s Ultrafast (up to 550Mbps) and Gigabit (up to 1000Mbps) speed bands run on full fibre, where available.',
        ],
      },
      {
        heading: 'Wired vs Wi-Fi: Fix the Home Network First',
        paragraphs: [
          'Wi-Fi is a common cause of lag at home. Walls, distance, neighbouring networks and other devices can all add delay and make ping jump around. A wired Ethernet connection avoids most of that: Xbox recommends wired Ethernet for cloud gaming and, if you use Wi-Fi, connecting to the 5GHz band rather than 2.4GHz.',
        ],
        bullets: [
          'Plug the console or PC into the router with an Ethernet cable if you can.',
          'If the router is in another room, powerline adapters or a mesh system with a wired link between units can help.',
          'On Wi-Fi, use the 5GHz band and keep the router out in the open, away from other electronics.',
          'Pause big downloads, cloud backups and 4K streams on other devices during important matches.',
        ],
      },
      {
        heading: 'Router, NAT Type and Static IP',
        paragraphs: [
          'Consoles report a NAT type, such as open, moderate or strict (Type 1 to 3 on PlayStation). A strict NAT can stop voice chat or matchmaking with some players. Turning on UPnP in your router settings, or forwarding the ports your console maker lists, usually fixes it. Run your console’s network test first to see where you stand.',
          'With OCCTA you can bring your own compatible router for £0 or choose a router option during your order, so a compatible gaming router you already own can stay. Most players do not need a static IP address; it is mainly useful if you host your own game server. OCCTA lists static IP as available on selected services.',
        ],
      },
      {
        heading: 'How to Test Your Connection for Gaming',
        paragraphs: ['A few simple checks tell you whether the problem is your broadband, your Wi-Fi or the game:'],
        bullets: [
          'Run a speed test on a device plugged in by Ethernet, then again over Wi-Fi where you play, to see how much the Wi-Fi costs you.',
          'Look at ping and jitter as well as download speed, and test in the evening, when networks are busiest.',
          'Use your console’s own network test to check NAT type and packet loss.',
          'If your wired speed is regularly well below the estimate in your contract, contact your provider.',
        ],
      },
      {
        heading: 'OCCTA Broadband for Gaming',
        paragraphs: [
          'OCCTA has four speed bands: Essential (up to 80Mbps), Superfast (up to 330Mbps), Ultrafast (up to 550Mbps) and Gigabit (up to 1000Mbps), with Ultrafast and Gigabit on full fibre where available. Your Contract Summary shows the address-specific speed estimate and, where available, a minimum guaranteed speed before you accept.',
          'You can choose Price Lock 24, which has a 24-month minimum term, or Flex 30, which is 30-day rolling with no fixed minimum term and normally 30 days’ notice, where eligible. Current prices for each band are on the broadband page.',
          'Standard residential broadband has no monthly data cap unless your order says otherwise. OCCTA does not intentionally block, slow down or prioritise lawful applications for commercial reasons, but may use reasonable, temporary network management, for example against security threats or exceptional congestion. There is no separate guarantee for latency, jitter or packet loss unless your order says so, but material quality faults are investigated with the network.',
        ],
      },
    ],
    faqs: [
      { question: 'What is a good ping for gaming?', answer: 'Lower is better. Under 50ms is a sensible target: Ofcom notes that some online gaming apps need a response time below 50ms. Fast-paced shooters and fighting games feel best with the lowest ping you can get, while turn-based and casual games are far more forgiving. The distance to the game server affects ping as much as your broadband does.' },
      { question: 'How many Mbps do I need for gaming?', answer: 'Playing online needs little bandwidth. Cloud gaming needs more: Xbox recommends at least 20Mbps for Xbox Cloud Gaming, and PlayStation lists 13Mbps for 1080p cloud streaming on PlayStation Portal. Plan for the whole household too: Which? suggests 50–100Mbps for a home with 4K streaming on one or two devices plus online gaming.' },
      { question: 'Is full fibre better for gaming?', answer: 'Usually, yes. Full fibre had the lowest latency in Ofcom’s measurements and uploads faster than part-fibre lines. Your Wi-Fi, router and the game server still matter, so plug in by Ethernet where you can.' },
      { question: 'Does Wi-Fi cause lag in games?', answer: 'It can. Wi-Fi adds a little delay and can make ping jump around, especially through walls or on the 2.4GHz band. A wired Ethernet connection is the most reliable option, and Xbox recommends it for cloud gaming.' },
      { question: 'What upload speed do I need to stream on Twitch?', answer: 'Twitch’s guidelines suggest a bitrate of about 6Mbps for 1080p at 60 frames per second and about 4.5Mbps for 720p at 60. Your upload speed needs to be comfortably above the bitrate you choose, to leave room for the game, voice chat and others in your home.' },
      { question: 'Does OCCTA throttle gaming traffic?', answer: 'OCCTA does not intentionally block, slow down or prioritise lawful applications, services or content for commercial reasons, and standard residential broadband has no monthly data cap unless your order says otherwise. Reasonable, temporary network management may apply, for example against security threats or exceptional congestion. Our traffic management policy has the details.' },
      { question: 'Do I need a static IP for gaming?', answer: 'Most players do not. A static IP is mainly useful if you host your own game server or need remote access to a device at home. OCCTA lists static IP as available on selected services, so ask before you order if you need one.' },
      { question: 'Can I get gaming broadband without a long contract?', answer: 'Yes, where eligible. OCCTA Flex 30 is 30-day rolling with no fixed minimum term and normally 30 days’ notice. Price Lock 24 has a 24-month minimum term and usually a lower monthly price for the same speed band.' },
    ],
    dateModified: '2026-12-17',
    ctaText: 'View Broadband Plans',
    ctaLink: '/broadband',
    relatedSlugs: ['what-broadband-speed-do-i-need', 'broadband-for-working-from-home', 'no-contract-broadband-uk'],
    links: [
      { label: 'Check broadband at your address', to: '/order' },
      { label: 'OCCTA broadband plans and prices', to: '/broadband' },
      { label: 'Gaming broadband at OCCTA', to: '/broadband-for-gaming' },
      { label: 'Full fibre broadband', to: '/full-fibre-broadband' },
      { label: 'Mesh Wi-Fi: the guide', to: '/learn/mesh-wifi-guide' },
      { label: 'Slow Wi-Fi fixes', to: '/help/slow-wifi-fix' },
      { label: 'How to test your broadband speed properly', to: '/help/how-to-test-broadband-speed-correctly' },
      { label: 'Traffic management and network policy', to: '/legal/network-management' },
    ],
    sources: [
      { label: 'Ofcom: UK Home Broadband Performance (March 2023 data)', url: 'https://www.ofcom.org.uk/__data/assets/pdf_file/0032/267926/march-23-home-broadband-performance.pdf' },
      { label: 'Which?: What broadband speed do I need?', url: 'https://www.which.co.uk/reviews/broadband/article/what-broadband-speed-do-i-need-aRxZX0q3jekp' },
      { label: 'Xbox Wire: Getting started with Xbox Cloud Gaming', url: 'https://news.xbox.com/en-us/2025/12/19/getting-started-with-xbox-cloud-gaming/' },
      { label: 'PlayStation Support: Cloud streaming on PlayStation Portal', url: 'https://www.playstation.com/en-us/support/subscriptions/psportal-cloud-game-streaming/' },
      { label: 'Twitch Help: Broadcasting guidelines', url: 'https://help.twitch.tv/s/article/broadcasting-guidelines?language=en_US' },
      { label: 'ISPreview: Openreach to withdraw some legacy FTTP speed tiers', url: 'https://www.ispreview.co.uk/index.php/2024/12/openreach-to-withdraw-some-legacy-uk-fttp-broadband-speed-tiers.html' },
    ],
  },
  {
    slug: 'broadband-for-working-from-home',
    title: 'Best Broadband for Working from Home UK',
    metaTitle: 'Best Broadband for Working from Home — WFH Guide',
    description: 'Find the best broadband for working from home in the UK. Reliable fibre for video calls, cloud apps, and remote work without interruptions.',
    keywords: 'broadband working from home, WFH broadband, remote work internet, home office broadband, reliable broadband, video call broadband',
    category: 'broadband',
    categoryLabel: 'Broadband',
    intro: 'Working from home requires reliable, fast broadband. Dropped video calls, slow file uploads, and buffering are not just annoying — they hurt your productivity. Here is how to choose the right broadband for remote work.',
    sections: [
      {
        heading: 'Why WFH Broadband Is Different',
        paragraphs: [
          'When working from home, your broadband becomes a business-critical tool. You need consistent upload AND download speeds, low latency for video calls, and enough bandwidth for cloud applications like Office 365, Google Workspace, and Slack.',
          'Standard broadband that works fine for Netflix might struggle with a full day of Zoom meetings, file syncing, and cloud app usage — especially if others in the household are online too.',
        ],
      },
      {
        heading: 'Recommended Speeds for Remote Work',
        paragraphs: ['Match your speed to your work pattern:'],
        bullets: [
          'Email and web browsing: 10-30Mbps',
          'Regular video calls (Zoom, Teams): 50-80Mbps',
          'HD video calls + screen sharing: 80-150Mbps',
          'Multiple remote workers in one household: 200-500Mbps',
          'Large file uploads (design, video, engineering): 300Mbps+',
        ],
      },
      {
        heading: 'Upload Speed Matters',
        paragraphs: [
          'Most providers advertise download speeds but say little about uploads. For video calls, screen sharing, and cloud file syncing, upload speed is crucial. FTTP (full fibre) connections usually upload much faster than part-fibre (FTTC) lines, although on most home plans the upload speed is still lower than the download speed, so check the upload estimate for your address before you order.',
        ],
      },
      {
        heading: 'OCCTA for Home Workers',
        paragraphs: [
          'OCCTA offers public broadband speed bands up to 1000Mbps where available. The address-specific technology, speed information and applicable usage terms are confirmed before acceptance. OCCTA offers Price Lock 24 and Flex 30 where available. Any speed or plan change is subject to availability and the terms shown before you agree it. UK-based support is available if you need help.',
        ],
      },
    ],
    faqs: [
      { question: 'What speed do I need for working from home?', answer: 'For regular video calls and cloud apps, 80Mbps is a good minimum. For households with multiple workers, 200Mbps+ is recommended.' },
      { question: 'Is upload speed important for WFH?', answer: 'Yes. Video calls, screen sharing, and cloud file uploads all depend on upload speed. FTTP connections offer the best upload speeds.' },
      { question: 'Can I claim broadband as a business expense?', answer: 'You may be able to claim a portion. Check HMRC guidance or speak to your accountant.' },
      { question: 'Do I need a business broadband plan?', answer: 'For most home workers, residential broadband is fine. Business plans are only needed if you require static IPs or SLA guarantees.' },
    ],
    ctaText: 'View Broadband Plans',
    ctaLink: '/broadband',
    relatedSlugs: ['cheap-broadband-uk', 'how-to-switch-broadband'],
  },
  {
    slug: 'fibre-broadband-explained',
    title: 'Fibre Broadband Explained: FTTC vs FTTP',
    metaTitle: 'Fibre Broadband Explained — FTTC vs FTTP UK',
    description: 'Understand the difference between FTTC and FTTP fibre broadband in the UK. Learn which type you have and what speeds you can expect.',
    keywords: 'fibre broadband explained, FTTC vs FTTP, full fibre broadband, fibre to the cabinet, fibre to the premises, fibre broadband UK',
    category: 'broadband',
    categoryLabel: 'Broadband',
    intro: 'Not all fibre broadband is the same. Understanding the difference between FTTC and FTTP can help you choose the right plan and know what speeds to expect at your address.',
    sections: [
      {
        heading: 'What Is FTTC (Fibre to the Cabinet)?',
        paragraphs: [
          'FTTC uses fibre optic cables from the exchange to the green street cabinet, then copper wires from the cabinet to your home. This is the most common type of fibre broadband in the UK.',
          'Because the last stretch uses copper, speeds are limited. Typical FTTC speeds range from 36Mbps to 80Mbps depending on your distance from the cabinet.',
        ],
      },
      {
        heading: 'What Is FTTP (Fibre to the Premises)?',
        paragraphs: [
          'FTTP — also called full fibre — uses fibre optic cables all the way from the exchange to your home. No copper at all. This delivers the fastest possible speeds: up to 1000Mbps where available or even 1Gbps.',
          'FTTP is being rolled out across the UK by Openreach and alternative networks. Coverage is expanding rapidly, with over 14 million UK homes now able to access full fibre.',
        ],
      },
      {
        heading: 'Which Is Better?',
        paragraphs: ['Here is how FTTC and FTTP compare:'],
        bullets: [
          'Speed: FTTP is significantly faster (up to 1000Mbps where available vs 80Mbps for FTTC)',
          'Reliability: FTTP is more consistent as there is no copper degradation',
          'Upload speed: FTTP offers much faster uploads, important for WFH and cloud services',
          'Availability: FTTC is available to ~95% of UK premises; FTTP covers ~60% and growing',
          'Price: OCCTA publishes customer-facing speed bands rather than a universal technology price. Final price and technology are resolved for the address and confirmed before acceptance.',
        ],
      },
      {
        heading: 'How to Check What You Can Get',
        paragraphs: [
          'Enter your postcode on our broadband page to see whether FTTC, FTTP, or both are available at your address. We will show you the exact speeds and plans you can order.',
        ],
      },
    ],
    faqs: [
      { question: 'How do I know if I have FTTC or FTTP?', answer: 'Check your postcode on our broadband page. If speeds above 80Mbps are available, you likely have FTTP access.' },
      { question: 'Is FTTP worth the extra cost?', answer: 'If you need speeds above 80Mbps, work from home, or have a busy household, FTTP is worth it for the speed and reliability.' },
      { question: 'Can I upgrade from FTTC to FTTP?', answer: 'Yes, if FTTP is available at your address. An engineer visit may be needed to install the fibre line to your property.' },
      { question: 'Is full fibre available in my area?', answer: 'Enter your postcode on our broadband page to check. FTTP coverage is expanding across the UK.' },
    ],
    ctaText: 'Check Your Postcode',
    ctaLink: '/broadband',
    relatedSlugs: ['cheap-broadband-uk', 'no-contract-broadband-uk'],
  },
  {
    // Refreshed 16 Dec 2026 for the growing student queries (student broadband,
    // student wifi deals, broadband for students): tenancy vs term, speed for a
    // shared house, account holder, splitting the bill, moving out. Sourced
    // (Ofcom, Netflix); OCCTA facts checked on the live site the same day.
    slug: 'broadband-for-students',
    title: 'Student Broadband and Wi-Fi: Getting the Right Deal for a Shared House',
    metaTitle: 'Student Broadband & Wi-Fi UK: Avoid Long Contracts',
    description: 'Student broadband and Wi-Fi for shared houses: compare 30-day rolling Flex 30 with 24-month Price Lock 24, check the speed you need and your address first.',
    keywords: 'student broadband, student broadband deals, student wifi, student wifi deals, broadband for students, student house broadband, 9 month broadband, Flex 30',
    category: 'broadband',
    categoryLabel: 'Broadband',
    intro: 'Most student houses need broadband for one academic year, shared between several people, at an address you may only have seen once before moving in. This guide explains how to match broadband to your tenancy, how much speed a shared house needs, whose name should go on the account, how to split the bill and what to do when you move out.',
    sections: [
      {
        heading: 'The Short Answer',
        paragraphs: [
          'If your tenancy is shorter than your broadband contract, you can end up paying an early termination charge or paying for a house you no longer live in. A 30-day rolling plan avoids that, because you give notice when you are ready to leave.',
          'Before anyone orders, check what your exact address can get, choose a speed for the number of people sharing, agree in writing who pays what, and set a reminder to give notice before you move out.',
        ],
      },
      {
        heading: 'Match the Broadband to Your Tenancy',
        paragraphs: [
          'Student tenancies often run for an academic year or a fixed 12 months, while many broadband deals have an 18 or 24-month minimum term. Compare the total you would pay for the months you will actually live there, including any exit charge, rather than the monthly price alone.',
          'OCCTA offers two options. Flex 30, where available, is 30-day rolling with no fixed minimum term and no remaining-month early termination charge; normal notice is 30 days. Price Lock 24 has a 24-month minimum term with the monthly price fixed for that term, and an early termination charge may apply if you leave during it. With either, separately valid network cease or migration charges may apply where lawful, actually incurred and disclosed.',
          'Ofcom says providers must give you a short written contract summary before you agree, covering the charges, how long the contract lasts and how to cancel. Read it before you order: it is the quickest way to compare two deals like for like.',
          'Questions worth asking any provider before you sign:',
        ],
        bullets: [
          'How long is the minimum term, and how much notice do I give?',
          'What would I pay in total if I left after 10 months?',
          'Is there a setup, installation or router charge at this address?',
          'Can the monthly price change during the term?',
          'Is there a charge when the line is ended or moved?',
        ],
      },
      {
        heading: 'Check What Your Student House Can Get',
        paragraphs: [
          'Availability and speed vary from one address to the next, even on the same street, so a deal advertised for your city may not be available at your house. Use an address checker before agreeing anything with your housemates. Ofcom also runs a free checker that shows the types of broadband and the fastest speeds available at an address.',
          'If the house already has a working line from the previous tenants, getting connected is usually simpler. If it needs a new line or an engineer visit, tell your landlord or letting agent early: an adult aged 18 or over must be there for the engineer, and new cabling or drilling may need the landlord’s permission.',
          'Many halls of residence and purpose-built student blocks include Wi-Fi in the rent. Check with the accommodation office before ordering your own broadband for a room there.',
        ],
      },
      {
        heading: 'How Much Speed Does a Shared House Need?',
        paragraphs: [
          'Ofcom’s guide to choosing broadband suggests about 10Mbit/s for an HD video call, about 30Mbit/s for one person streaming in Ultra HD and around 300Mbit/s for several people streaming Ultra HD at once. Netflix recommends 5Mbps or more for each Full HD stream and 15Mbps or more for each 4K stream.',
          'OCCTA broadband comes in four speed bands: Essential up to 80Mbps, Superfast up to 330Mbps, and Ultrafast up to 550Mbps and Gigabit up to 1000Mbps where available. The speed you can get depends on your address, and we confirm the estimate for it before you accept.',
          'Plan for the busiest hour of the evening, when everyone is online at once, rather than an average across the day. As a rough guide:',
        ],
        bullets: [
          '1–2 people, mostly streaming and coursework: an entry-level fibre plan such as up to 80Mbps is usually enough.',
          '3–4 people streaming, on video calls and gaming at the same time: up to 330Mbps leaves room for everyone.',
          '5 or more people, or lots of gaming and large downloads: consider up to 550Mbps or up to 1000Mbps where available.',
        ],
      },
      {
        heading: 'Getting Wi-Fi to Every Room',
        paragraphs: [
          'In a big shared house, slow Wi-Fi is often about coverage rather than the broadband line itself. A router tucked behind the TV in a downstairs corner may struggle to reach a top-floor bedroom.',
        ],
        bullets: [
          'Put the router somewhere central and off the floor, away from thick walls, mirrors and the microwave.',
          'Use an Ethernet cable for a desktop PC or games console near the router.',
          'In larger houses, mesh Wi-Fi uses several units to spread the signal more evenly.',
          'With OCCTA you can bring your own router for £0 or choose one at checkout.',
        ],
      },
      {
        heading: 'Whose Name Goes on the Account?',
        paragraphs: [
          'One person is the account holder. They agree to the contract, the payment comes from their bank account and they are responsible for the bill, so choose someone everyone trusts who will live in the house for the whole tenancy.',
          'OCCTA takes payment by Direct Debit or bank transfer only, not by card or over the phone.',
          'If a housemate needs to deal with us for the account holder, for example while they are away, the account holder can nominate them by raising a ticket or emailing us from the account’s email address with the person’s name and how they will contact us. The account holder can remove them at any time.',
        ],
      },
      {
        heading: 'Splitting the Bill Without Falling Out',
        paragraphs: [
          'Agree the details before anyone orders: who is on the account, how much each person pays, the date they pay it and what happens if someone moves out early. Put it in the house group chat or a shared note so nobody has to remember.',
          'The simplest set-up is for each housemate to pay their share to the account holder by standing order a few days before the bill is collected. Divide the monthly price by the number of people sharing: a £40 bill shared four ways is £10 each. Remember to split any one-off setup or router charge too.',
        ],
      },
      {
        heading: 'Moving Out, Summer and Next Year',
        paragraphs: [
          'On Flex 30, give 30 days’ notice so the service ends around the time you hand back the keys. If you are keeping the house over the summer you can carry on paying monthly; if everyone is leaving, giving notice early in the final month avoids paying for an empty house.',
          'Return the router if your agreement asks you to. On OCCTA Flex 30, the router should be returned if you cancel within the first 12 months.',
          'Moving to another house next year? Tell us your new address and move date as early as you can, ideally a month ahead and at least two weeks, so we can check what the new address can get. If the service can move without a new line, ONT, installation or extra equipment, there is no home-move fee; if network work is needed, we tell you the charge before anything is ordered.',
        ],
      },
    ],
    faqs: [
      { question: 'Can I get broadband for 9 or 10 months?', answer: 'You don’t need a contract that matches your tenancy exactly. A 30-day rolling plan such as OCCTA Flex 30 has no fixed minimum term: you give 30 days’ notice when you are ready to leave, with no remaining-month early termination charge. Separately valid network cease or migration charges may apply where lawful, actually incurred and disclosed.' },
      { question: 'Is there a student discount on broadband?', answer: 'Offers change, so compare the total cost over the months you will live there, including any exit charge, rather than a headline discount. If someone in the house claims Universal Credit or certain other benefits, Ofcom lists cheaper social tariffs; the person claiming must be the main person on the contract.' },
      { question: 'Do students need a credit check for broadband?', answer: 'Any identity, credit or eligibility checks depend on the service you choose and the current ordering process. The OCCTA order journey explains what applies before you commit.' },
      { question: 'Who should be the account holder in a shared house?', answer: 'Someone who will live there for the whole tenancy and whom everyone trusts, because the payment comes from their bank account and they are responsible for the bill. Agree in writing how and when everyone else pays their share.' },
      { question: 'How much broadband speed does a student house need?', answer: 'Ofcom suggests about 10Mbit/s for an HD video call and around 300Mbit/s for several people streaming Ultra HD at once. For three or four people, up to 330Mbps usually leaves room for everyone at the busiest time. Check what your address can get first.' },
      { question: 'Can we keep the broadband over the summer?', answer: 'Yes. On Flex 30 you keep paying monthly for as long as you want the service, and give 30 days’ notice when you are ready to leave.' },
      { question: 'Can I cancel when I move out?', answer: 'Yes. Flex 30 normally needs 30 days’ notice and has no remaining-month early termination charge. Price Lock 24 has a 24-month minimum term, and an early termination charge may apply if you leave during it. Separately valid network charges may apply to either.' },
      { question: 'How do I set up student broadband?', answer: 'Check the address, agree who will be the account holder, then order and choose whether to bring your own router or pick one at checkout. Once the network accepts the order, we confirm the go-live date by email. If an engineer is needed, an adult aged 18 or over must be at the property.' },
    ],
    dateModified: '2026-12-16',
    ctaText: 'View Student-Friendly Plans',
    ctaLink: '/broadband',
    relatedSlugs: ['broadband-for-renters', 'no-contract-broadband-uk', 'how-to-switch-broadband'],
    links: [
      { label: 'Check broadband at your address', to: '/order' },
      { label: 'OCCTA broadband plans and prices', to: '/broadband' },
      { label: 'How much broadband speed do I need?', to: '/learn/broadband-speed-guide' },
      { label: 'Mesh Wi-Fi: the guide', to: '/learn/mesh-wifi-guide' },
      { label: 'Letting someone manage your account', to: '/help/authorised-account-holder' },
      { label: 'Moving home with OCCTA', to: '/help/move-home' },
    ],
    sources: [
      { label: 'Ofcom: Choose the right broadband for your needs', url: 'https://www.ofcom.org.uk/phones-and-broadband/saving-money/choosing-broadband' },
      { label: 'Ofcom: Contracts (contract summary before you agree)', url: 'https://www.ofcom.org.uk/make-a-complaint/complain-about-mobile-phone-or-internet-services/contracts' },
      { label: 'Ofcom: Social tariffs', url: 'https://www.ofcom.org.uk/phones-and-broadband/saving-money/social-tariffs' },
      { label: 'Netflix Help Centre: recommended internet speeds', url: 'https://help.netflix.com/en/node/306' },
    ],
  },
  {
    slug: 'how-to-get-broadband-with-bad-credit',
    title: 'Broadband Eligibility with Limited Credit History',
    metaTitle: 'Broadband Eligibility with Limited Credit History | OCCTA',
    description: 'Understand broadband ordering and eligibility requirements when you have limited or adverse credit history. OCCTA explains what applies before you commit.',
    keywords: 'broadband eligibility, broadband with limited credit history UK, broadband ordering requirements, flexible broadband',
    category: 'broadband',
    categoryLabel: 'Broadband',
    intro: 'Eligibility processes vary by provider, product and payment method. Do not assume every broadband order is credit-check-free. OCCTA explains any identity, credit or eligibility requirement during the current order journey before you commit.',
    sections: [
      {
        heading: 'What Eligibility Checks Can Apply?',
        paragraphs: [
          'A provider may need to verify identity, service address, payment details or other eligibility information before accepting an order.',
          'The exact requirement depends on the selected service and current ordering process. OCCTA does not make a blanket promise that every tariff avoids credit or identity checks.',
        ],
      },
      {
        heading: 'Choose the Right Contract Structure',
        paragraphs: [
          'OCCTA may offer Flex 30 and Price Lock 24 where eligible. Flex 30 is 30-day rolling with no fixed minimum term. Price Lock 24 has a 24-month minimum term.',
          'The Contract Summary and Contract Information show the accepted minimum term, notice, price, setup and termination-related charges before acceptance.',
        ],
      },
      {
        heading: 'Check Total Cost and Setup',
        paragraphs: [
          'Headline monthly price is only part of the decision. Review setup, activation, engineer, router/equipment and any other one-off charges shown for your address.',
          'Billing starts only after the service is confirmed live. Monthly subscription charges are then billed in advance on the agreed billing date; the first invoice may also include agreed one-off charges and a pro-rata amount.',
        ],
      },
      {
        heading: 'Practical Steps Before Ordering',
        paragraphs: ['Use the live order journey rather than assumptions about eligibility:'],
        bullets: [
          'Check the exact service address and available technology',
          'Review the current price and minimum term',
          'Read any identity, credit or eligibility requirement shown in the journey',
          'Review setup, router and engineer charges before acceptance',
          'Keep the Contract Summary and Contract Information for your records',
        ],
      },
    ],
    faqs: [
      { question: 'Can I get broadband with limited or adverse credit history?', answer: 'Possibly, but eligibility depends on the selected service and current ordering process. Check the live journey for the exact requirements that apply to your order.' },
      { question: 'Does OCCTA always avoid hard credit checks?', answer: 'No blanket promise is made. Any identity, credit or eligibility check depends on the selected service and current ordering process and is explained before you commit.' },
      { question: 'Do I need to pay a deposit?', answer: 'Any deposit or upfront requirement depends on the selected order. Exact one-off charges are shown before acceptance.' },
      { question: 'How quickly can I get connected?', answer: 'Installation timing depends on the address, network and whether engineering work is required. The provisional service date is shown where available and remains subject to network confirmation unless expressly committed.' },
    ],
    ctaText: 'Check Your Address',
    ctaLink: '/broadband',
    relatedSlugs: ['no-contract-broadband-uk', 'cheap-broadband-uk'],
  },
  // -------- New SEO blog posts (internet self-help & customer education) --------
  {
    slug: 'what-broadband-speed-do-i-need',
    title: 'What Broadband Speed Do I Really Need?',
    metaTitle: 'What Broadband Speed Do I Need? UK Guide',
    description: 'Pick the right broadband speed for your household. Honest guidance for streaming, gaming, working from home and big families — no upselling.',
    keywords: 'broadband speed guide uk, what speed do i need, mbps explained, streaming broadband',
    category: 'broadband',
    categoryLabel: 'Broadband',
    intro: "Bigger isn't always better. Most UK households are paying for speed they'll never use. Here's the honest breakdown.",
    sections: [
      { heading: 'The rough rule', paragraphs: ['Allow about 25 Mbps per heavy user (4K streaming, video calls, online gaming). Add 5 Mbps per light user (browsing, music, social).'] },
      { heading: 'By household', paragraphs: [''], bullets: ['1–2 people, light use: 36 Mbps is plenty.', '2–4 people, mixed use: 100–150 Mbps hits the sweet spot.', '4+ people or serious WFH/gaming: 300–500 Mbps.', 'Smart home, multiple 4K TVs, content creators: gigabit.'] },
      { heading: 'Upload speed matters too', paragraphs: ['If you do video calls, livestream, or back up to the cloud, upload speed is what stutters first. Full-fibre plans usually upload much faster than part-fibre lines, though on most home plans upload is still lower than download, so check the upload estimate for your address.'] },
    ],
    faqs: [
      { question: 'Is gigabit overkill for a normal home?', answer: 'For most homes, yes. Unless you have 5+ heavy users or do heavy uploads, 150–500 Mbps feels identical day-to-day.' },
      { question: 'Why is my actual speed slower than advertised?', answer: 'Often the bottleneck is Wi-Fi rather than the line. Test with a device plugged into the router by Ethernet to see the speed reaching your home. If that is regularly well below the speed estimate in your contract, contact your provider.' },
    ],
    ctaText: 'Check what\u2019s available',
    ctaLink: '/broadband',
    relatedSlugs: ['no-contract-broadband-uk'],
  },
  {
    slug: 'fibre-vs-full-fibre-explained',
    title: 'Fibre vs Full Fibre Broadband — What\u2019s the Difference?',
    metaTitle: 'Fibre vs Full Fibre Broadband Explained | OCCTA',
    description: '"Fibre" doesn\u2019t always mean fibre all the way. Here\u2019s the difference between FTTC and FTTP — and why it matters for your speed.',
    keywords: 'fibre vs full fibre, fttc vs fttp, full fibre uk explained',
    category: 'broadband',
    categoryLabel: 'Broadband',
    intro: 'British broadband marketing is a mess. Two providers can both say "fibre" and mean very different things. Here\u2019s the plain version.',
    sections: [
      { heading: 'FTTC — Fibre to the Cabinet', paragraphs: ['Fibre runs to the green street cabinet, then old copper wire runs to your house. Speeds top out around 80 Mbps and drop the further you live from the cabinet.'] },
      { heading: 'FTTP — Fibre to the Premises (a.k.a. Full Fibre)', paragraphs: ['Fibre runs all the way to your house. Speeds up to 1+ Gbps, much lower latency, and far more reliable. This is the real thing.'] },
      { heading: 'How to tell which one you can get', paragraphs: ['Pop your postcode into our checker — we show both options side by side, with no marketing fluff.'] },
    ],
    faqs: [
      { question: 'Is FTTP worth paying more for?', answer: 'If you can get it for similar money, yes. The upload speed and reliability gap is huge.' },
      { question: 'Will FTTP need new wiring?', answer: 'Yes — an engineer pulls a fibre cable from the nearest pole or pit and fits a small box on the wall. Installation requirements and any charge are confirmed for the address before acceptance.' },
    ],
    ctaText: 'See your line options',
    ctaLink: '/broadband',
    relatedSlugs: ['what-broadband-speed-do-i-need'],
  },
  {
    slug: 'how-to-switch-broadband-uk',
    title: 'How to Switch Broadband in the UK (3 Steps)',
    metaTitle: 'How to Switch Broadband UK — Step by Step | OCCTA',
    description: 'Switching broadband is now genuinely easy thanks to Ofcom\u2019s One Touch Switch. Here\u2019s exactly how it works.',
    keywords: 'how to switch broadband uk, one touch switch, broadband switching',
    category: 'broadband',
    categoryLabel: 'Broadband',
    intro: 'Since September 2024, switching UK broadband takes one form. No phone calls to your old provider, no double-billing, no overlap.',
    sections: [
      { heading: 'Step 1 — Pick your new provider', paragraphs: ['Check your postcode, pick a plan, and place the order. You\u2019ll be asked if you\u2019re switching from another provider — say yes.'] },
      { heading: 'Step 2 — Your new provider does the rest', paragraphs: ['Under One Touch Switch, they contact your old provider on your behalf, agree a switchover date, and tell you when it\u2019ll happen.'] },
      { heading: 'Step 3 — Follow the confirmed switch-day instructions', paragraphs: ['Use the confirmed date and equipment instructions for your order. A brief outage can occur, and the billing handover follows the applicable switching rules and the services actually being moved.'] },
    ],
    faqs: [
      { question: 'Will I have any downtime?', answer: 'A brief outage can occur. The expected date, engineer requirement and any known downtime risk depend on the actual services and are confirmed for the order.' },
      { question: 'What if I\u2019m still in contract?', answer: 'Your old provider may charge an exit fee — your new provider will tell you the figure before you commit.' },
      { question: 'Can I keep my landline number?', answer: 'Yes, it\u2019s included in the One Touch Switch process.' },
    ],
    howTo: {
      name: 'Switch UK Broadband in 3 Steps (One Touch Switch)',
      description: 'Move UK broadband providers using Ofcom One Touch Switch in three simple steps.',
      totalTime: 'PT14D',
      steps: [
        { name: 'Pick your new provider', text: 'Check your postcode, choose a plan and place the order. Tell them you are switching from another provider.' },
        { name: 'Let your new provider handle the rest', text: 'Under One Touch Switch, they contact your existing provider, agree a switch date and confirm it back to you.' },
        { name: 'Plug in on switch day', text: 'On the agreed day, plug in the new router. The old service ends at midnight the same day, so there is no overlap or double billing.' },
      ],
    },
    ctaText: 'Start your switch',
    ctaLink: '/broadband',
    relatedSlugs: ['no-contract-broadband-uk'],
  },
  {
    slug: 'why-your-wifi-is-slow',
    title: 'Why Is My Internet Slow? How to Find the Cause and Fix It',
    metaTitle: 'Why Is My Internet or Wi-Fi Slow? Causes & Fixes | OCCTA',
    description: 'Why is your internet or Wi-Fi slow? Find the cause with a five-minute wired test, then fix it with Ofcom and Which? advice, mostly for free.',
    keywords: 'why is my internet slow, why is my wifi slow, how to fix slow wifi, why is my broadband so slow, slow broadband speed, slow internet, wifi slow but broadband fine, internet slow at night',
    category: 'broadband',
    categoryLabel: 'Broadband',
    intro: 'Slow internet usually comes down to one of three things: the broadband line into your home, your Wi-Fi, or the device you are using. A five-minute test tells you which one it is, and that decides the fix. This guide walks through the checks in order, the usual causes behind each, the fixes that work (most of them free) and what to do if the line itself is slower than your contract says. The tips draw on advice from Which? and Ofcom.',
    sections: [
      {
        heading: 'The Short Answer',
        paragraphs: [
          'Start by testing your speed on a device plugged into the router with an Ethernet cable, then test again over Wi-Fi in the room where things feel slow. The two results point you to the cause:',
        ],
        bullets: [
          'Fast on a cable, slow on Wi-Fi: it is a Wi-Fi problem. Router position, interference, distance and the number of devices online are the usual causes.',
          'Slow on a cable too: the problem is the broadband reaching your home, the router or a fault. Check for faults, test at different times of day and compare the result with your contract.',
          'Only one device is slow: the device is the likely bottleneck, for example an older Wi-Fi standard, an update running in the background or a weak signal where it sits.',
          'Slow mainly in the evening: networks are busiest between 8pm and 10pm, so some slowdown at that time is common. A big, regular drop on a cable is worth reporting.',
        ],
      },
      {
        heading: 'Step 1: Run a Wired Speed Test',
        paragraphs: [
          'Plug a laptop or computer straight into the router with an Ethernet cable, close other apps and pause streaming, downloads and cloud backups on other devices. Then run a speed test. Which? says a wired connection gives the most accurate reading of the speed coming into your home.',
          'Run the same test over Wi-Fi, standing where you normally use the internet. If the wired result is close to what you expect and the Wi-Fi result is much lower, your broadband is doing its job and the fixes below for Wi-Fi will help most.',
          'Check the cable and the port too. Ofcom notes that an Ethernet cable needs to support your broadband speed, or it will limit performance. A laptop, adapter or cable that only supports 100Mbps Ethernet will never show more than about 100Mbps, whatever your plan. Test a few times, including once in the evening, and note the results; they are useful if you need to report a fault.',
        ],
      },
      {
        heading: 'Why Is My Wi-Fi Slow? The Common Causes',
        paragraphs: [
          'Ofcom’s advice is blunt: your Wi-Fi connection will never be faster than your broadband service. But plenty of things in a home can make it slower. These are the most common:',
        ],
        bullets: [
          'Where the router sits: walls, water, metal and glass all block the signal, and Ofcom says brick internal walls make coverage harder than hollow ones. A router in a cupboard, behind the TV, on the floor or next to a fish tank or radiator loses a lot of range. Which? adds that a router next to a window sends half its signal outside.',
          'Interference: Ofcom advises keeping the router away from other electrical equipment, naming microwave ovens, baby monitors, fairy lights and cordless phones.',
          'Distance and the Wi-Fi band: most routers broadcast on 2.4GHz and 5GHz. Lower frequencies give better coverage but lower speeds, so 2.4GHz reaches further and 5GHz is usually faster close to the router.',
          'Too many devices: bandwidth is shared, so every phone, TV, console and smart device online takes a slice. Which? points out that devices can use the connection even when nobody is actively using them, for example to download updates or back up photos.',
          'Older routers and devices: newer Wi-Fi standards are faster, and Ofcom notes that older phones, tablets and laptops don’t benefit from newer features such as Wi-Fi 6. In Ofcom’s table, Wi-Fi 4 is rated at around 100Mbps, Wi-Fi 5 at around 200Mbps and Wi-Fi 6 at 600Mbps and above.',
          'Busy channels: neighbouring networks can crowd the same Wi-Fi channel. Many routers pick the least congested channel automatically.',
          'An unsecured network: if your Wi-Fi has no password or still uses the default one, other people may be sharing your connection.',
        ],
      },
      {
        heading: 'How to Fix Slow Wi-Fi, in Order',
        paragraphs: [
          'Start with the free fixes. Most homes see the biggest difference from the first few.',
        ],
        bullets: [
          '1. Move the router: central in the home, off the floor (a shelf is ideal) and out in the open, away from windows, radiators, fish tanks and large metal objects. If it has several aerials, Ofcom suggests angling them differently, for example one upright and one sideways.',
          '2. Keep it away from other electronics, especially microwaves, baby monitors, cordless phone bases and fairy lights.',
          '3. Restart it once, then leave it on. A restart can clear a glitch and let the router pick a quieter channel, but Which? warns that switching the router off often can make the line look unstable, which on some lines leads to the speed being reduced automatically.',
          '4. Use the right band: 5GHz for devices near the router, 2.4GHz for rooms further away. Many routers combine both under one network name and choose for you.',
          '5. Plug in the big users: connect TVs, games consoles and desktop computers by Ethernet. Ofcom says a cable often gives a better connection than Wi-Fi for a device that doesn’t move.',
          '6. Update and tidy up: update the router firmware and your devices’ software, and pause large downloads, game updates and cloud backups while you need the speed.',
          '7. Secure your Wi-Fi with a strong password you have set yourself, and remove devices you don’t recognise.',
          '8. Fill the gaps in larger homes: Ofcom says mesh systems improve coverage without reducing broadband performance, with starter packs from around £60 to over £200. Extenders can reduce speed and responsiveness, and powerline adapters (from about £20) depend on your home’s wiring. Ofcom recommends buying equipment marked CE.',
          '9. Consider a newer router: Ofcom notes that older routers, or ones that keep disconnecting, may benefit from an upgrade, because newer models support more devices with better coverage and speeds.',
        ],
      },
      {
        heading: 'Why Is My Broadband Slow Even on a Cable?',
        paragraphs: [
          'If the wired test is slow too, the cause is the broadband reaching your home, the router, the wiring inside your home or a fault. Which? names two main causes of slow broadband: the speed delivered to your property and poor Wi-Fi inside it. On part-fibre (FTTC) lines, the speed you get partly depends on how far your home is from the street cabinet. Full fibre (FTTP) runs fibre all the way to a box in your home.',
          'On a phone-line connection, Which? recommends plugging the router into the master socket rather than an extension socket, avoiding long extension leads, and fitting a microfilter to every phone plugged into the line. On full fibre, check the cable between the router and the fibre box is secure.',
          'Then work through these checks before you contact your provider:',
        ],
        bullets: [
          'Check your provider’s service status page for incidents or maintenance in your area.',
          'Restart the router (and the fibre box on full fibre) once and wait a few minutes for it to reconnect.',
          'Look at the router lights. A red or orange light usually points to a connection problem rather than Wi-Fi.',
          'Test on a cable at different times of day for a few days and keep a note of the results.',
          'If it is still slow, report a fault with your wired results, when the problem started and what you have tried.',
        ],
      },
      {
        heading: 'Is It Only Slow in the Evening?',
        paragraphs: [
          'Which? says the period between 8pm and 10pm is a particularly busy time for broadband networks, and Ofcom’s speeds code bases the busy-time speed estimates that participating providers give on the same 8pm to 10pm window. Some slowdown in the evening is common, especially when several people at home are streaming or gaming at once.',
          'If your wired speed drops sharply every evening and stays well below the estimate in your contract, record the times and results for a few days and tell your provider. That pattern helps them check whether the network needs attention.',
        ],
      },
      {
        heading: 'Your Rights If Your Broadband Is Slower Than Promised',
        paragraphs: [
          'Ofcom’s Broadband Speeds Code of Practice applies to the providers Ofcom lists: BT, EE, NOW Broadband, Plusnet, Sky, TalkTalk, Utility Warehouse, Virgin Media and Zen Internet. Under the code they should give you a minimum guaranteed speed. If your speed falls below it because of a problem on their network that they can’t fix within 30 days, they must let you leave your contract without an early exit fee. Since 21 December 2022 that right also covers products linked to the broadband financially, contractually or technically. Ofcom notes the exit right doesn’t apply to rolling monthly contracts, which you can leave by giving notice. With any other provider, check what your contract says.',
          'At OCCTA, your Contract Summary shows the address-specific speed estimate from the network and, where available, a minimum guaranteed speed before you accept. An “up to” figure is not a guarantee. If your speed is significantly, continuously or regularly below what your contract states, contact us: we’ll investigate with the network and set out the remedies available, which can include a repair, a price reduction or the right to end the affected service without penalty. Our traffic management and network policy has the details.',
        ],
      },
      {
        heading: 'When an Upgrade Makes Sense',
        paragraphs: [
          'If your wired speed matches what you pay for but the household keeps running out of speed, for example with several people streaming, working and gaming at the same time, a faster plan may help. Because Wi-Fi can’t be faster than the broadband behind it, upgrading the router alone won’t fix a line that is simply too slow for how you use it.',
          'OCCTA has four speed bands: Essential (up to 80Mbps), Superfast (up to 330Mbps), Ultrafast (up to 550Mbps) and Gigabit (up to 1000Mbps), with Ultrafast and Gigabit on full fibre, where available. You can choose an OCCTA Wi-Fi 6 router during your order or use your own compatible router for £0. A postcode check shows what your address can get, and current prices for each band are on the broadband page.',
        ],
      },
    ],
    faqs: [
      { question: 'Why is my internet slow all of a sudden?', answer: 'Check whether there is an outage or maintenance in your area, then restart the router once. Look for something new using the connection, such as a game update, cloud backup or another device streaming. If a wired speed test is still slow after that, report a fault with your results.' },
      { question: 'Why is my Wi-Fi slow when my broadband is fine?', answer: 'If a wired speed test is fast but Wi-Fi is slow, the problem is inside your home: usually router position, walls, interference from other electronics, distance from the router or too many devices online. Moving the router, using the 5GHz band nearby and plugging big users in by cable usually helps most.' },
      { question: 'Why is my internet slow at night?', answer: 'Evenings are the busiest time online. Which? says 8pm to 10pm is a particularly busy period for broadband networks, and more people at home are streaming at once. If your wired speed drops sharply every evening and stays well below your contract estimate, record the results and tell your provider.' },
      { question: 'I pay for 500Mbps, so why is my internet slow?', answer: 'Your devices and Wi-Fi may not keep up. Ofcom rates Wi-Fi 5 at around 200Mbps and Wi-Fi 6 at 600Mbps and above, and older devices don’t benefit from newer Wi-Fi features. A laptop, adapter or cable that only supports 100Mbps Ethernet will cap a wired test at about 100Mbps. Test with a modern device on a gigabit-capable port and cable.' },
      { question: 'Will a Wi-Fi extender fix slow Wi-Fi?', answer: 'It can extend coverage, but Ofcom notes that extenders can reduce speed and responsiveness. Mesh systems improve coverage without reducing broadband performance, and powerline adapters are another option, though their performance depends on your home’s wiring.' },
      { question: 'Does turning the router off and on again help?', answer: 'A single restart can clear a glitch and let the router pick a quieter Wi-Fi channel. Don’t switch it off every night, though: Which? warns that switching it off often can make the line look unstable, which on some lines leads to the speed being reduced automatically.' },
      { question: 'Can Christmas fairy lights slow down Wi-Fi?', answer: 'They can be one of several sources of interference. Ofcom advises keeping your router away from other electrical equipment, including fairy lights, microwave ovens, baby monitors and cordless phones.' },
      { question: 'What can I do if my broadband is slower than my contract says?', answer: 'Test on a cable at different times, keep the results and contact your provider. At OCCTA, if your speed is significantly, continuously or regularly below what your contract states, we investigate with the network and set out the remedies available, which can include a repair, a price reduction or the right to end the affected service without penalty.' },
    ],
    dateModified: '2026-12-19',
    ctaText: 'View Broadband Plans',
    ctaLink: '/broadband',
    relatedSlugs: ['what-broadband-speed-do-i-need', 'router-lights-and-broadband-troubleshooting', 'broadband-for-gaming'],
    links: [
      { label: 'Check broadband at your address', to: '/order' },
      { label: 'OCCTA broadband plans and prices', to: '/broadband' },
      { label: 'Routers: get one from us or bring your own', to: '/routers' },
      { label: 'Mesh Wi-Fi: the guide', to: '/learn/mesh-wifi-guide' },
      { label: 'Slow Wi-Fi fixes (help centre)', to: '/help/slow-wifi-fix' },
      { label: 'Broadband keeps dropping out', to: '/help/intermittent-dropouts' },
      { label: 'How to report a fault', to: '/help/report-a-fault' },
      { label: 'Traffic management and network policy', to: '/legal/network-management' },
    ],
    sources: [
      { label: 'Ofcom: Improving your wifi experience', url: 'https://www.ofcom.org.uk/phones-and-broadband/coverage-and-speeds/improving-your-wifi-experience' },
      { label: 'Ofcom: Broadband speeds code of practice', url: 'https://www.ofcom.org.uk/phones-and-broadband/coverage-and-speeds/broadband-speeds-code-practice' },
      { label: 'Which?: How to speed up slow broadband', url: 'https://www.which.co.uk/reviews/broadband/article/fix-bad-broadband/speed-up-slow-broadband-awfpo9b2tKoa' },
    ],
  },
  {
    slug: 'digital-voice-vs-landline',
    title: 'Digital Voice vs the Old Landline — What\u2019s Changing?',
    metaTitle: 'Digital Voice vs Landline UK Explained | OCCTA',
    description: 'The UK is switching off the old copper phone network. Here\u2019s what Digital Voice means for your home phone — and why it\u2019s actually an upgrade.',
    keywords: 'digital voice uk, landline switch off, voip home phone uk',
    category: 'home-phone',
    categoryLabel: 'Home Phone',
    intro: 'The copper phone network is being switched off, and Openreach plans to finish by 31 January 2027. Digital Voice replaces it: calls travel over your broadband, so your phone needs a working broadband connection and power.',
    sections: [
      { heading: 'How it works', paragraphs: ['Your home phone plugs into the router instead of a wall socket. Calls travel over your broadband. You keep your number.'] },
      { heading: 'What\u2019s better', paragraphs: [''], bullets: ['HD voice quality.', 'No crackle, no line noise.', 'Spam call blocking built in.', 'Voicemail by email.'] },
      { heading: 'What to watch', paragraphs: ['Digital Voice depends on working broadband, compatible equipment and mains power. If anyone relies on the phone for safety, healthcare or telecare, or has poor mobile coverage, tell OCCTA so we can assess appropriate resilience or alternative communication arrangements.'] },
    ],
    faqs: [
      { question: 'Will my number change?', answer: 'No. Numbers port across seamlessly.' },
      { question: 'Do I need a new handset?', answer: 'No — any standard phone works. Plug it into the green port on the router.' },
    ],
    ctaText: 'See Digital Voice plans',
    ctaLink: '/landline',
    relatedSlugs: [],
  },
  {
    slug: 'working-from-home-broadband',
    title: 'The Ideal Home Network for Working From Home',
    metaTitle: 'Working From Home Broadband Setup | OCCTA',
    description: 'Stop having to ask "can you repeat that?" on Zoom. Here\u2019s the WFH broadband setup that just works.',
    keywords: 'working from home broadband uk, wfh internet setup, best broadband for video calls',
    category: 'broadband',
    categoryLabel: 'Broadband',
    intro: 'WFH lives or dies on upload speed and stability. Get these right and meetings stop being awkward.',
    sections: [
      { heading: 'Pick full fibre if you can', paragraphs: ['Full fibre (FTTP) gives much higher upload speeds — what video calls actually need.'] },
      { heading: 'Ethernet the work machine', paragraphs: ['Even £15 of Ethernet cable beats £200 of Wi-Fi router for stability on calls.'] },
      { heading: 'Get a static IP if you VPN', paragraphs: ['Static IPs make corporate VPNs and remote desktop happier. We offer them as an add-on.'] },
      { heading: 'Quality-of-Service settings', paragraphs: ['Most modern routers let you prioritise the work laptop. Worth a 5-minute setup.'] },
    ],
    faqs: [
      { question: 'What speed do I need for WFH?', answer: '50 Mbps down and 10 Mbps up handles multiple HD video calls. More if you\u2019re sharing with family who stream.' },
    ],
    ctaText: 'Check WFH-ready plans',
    ctaLink: '/broadband',
    relatedSlugs: ['what-broadband-speed-do-i-need', 'fibre-vs-full-fibre-explained'],
  },
  {
    slug: 'no-credit-check-broadband-uk',
    title: 'Broadband Eligibility UK: What to Expect When Ordering',
    metaTitle: 'Broadband Eligibility & Ordering | OCCTA',
    description: 'Looking for broadband with limited credit history? Learn how OCCTA’s Flex 30 and Price Lock 24 options work and check the current ordering and eligibility requirements before you apply.',
    keywords: 'broadband eligibility UK, broadband ordering requirements, flexible broadband UK, broadband with limited credit history',
    category: 'broadband',
    categoryLabel: 'Broadband',
    intro: 'Most UK broadband providers run a hard credit check before they will switch you on. If your credit file is thin, damaged, or simply private, that is a real barrier. OCCTA is built differently: flexible terms, simple bank transfer or Direct Debit payments, and no long lock-in. Here is how to get connected without the credit-check hurdle.',
    sections: [
      {
        heading: 'Why do broadband providers run credit checks?',
        paragraphs: [
          'Big-name providers usually sign you to an 18 or 24-month contract and bill you in arrears. To them, that is lending — so they run a hard credit search to decide whether to take you on. A hard search shows on your credit file and can affect your score.',
          'If you have missed payments in the past, are new to the UK, or simply do not have much credit history, that search can come back as a decline — even though you can clearly afford the monthly bill.',
        ],
      },
      {
        heading: 'How OCCTA works without a hard credit check',
        paragraphs: [
          'OCCTA offers Flex 30 and Price Lock 24 where eligible. Any identity, credit or eligibility requirements are explained in the current order process before you commit.',
          'Payment method, any upfront amount and any identity, credit or eligibility requirement depend on the selected order and current process. These are shown before you commit.',
        ],
        bullets: [
          'Flex 30 is 30-day rolling with no fixed minimum term where eligible; normal notice is 30 days',
          'Pay your first invoice by bank transfer or Direct Debit',
          'Available payment methods are confirmed for the selected order',
          'Flex 30 has no remaining-month ETF; Price Lock 24 may have an ETF during the minimum term; separately valid network charges may apply where lawful',
        ],
      },
      {
        heading: 'Who is this best for?',
        paragraphs: ['Broadband eligibility suits a wide range of households:'],
        bullets: [
          'People rebuilding their credit after past missed payments',
          'New UK residents with little or no credit footprint',
          'Students and young adults who have never borrowed',
          'Anyone who prefers not to have a hard search on their file',
          'Renters who move often and want flexible terms',
        ],
      },
      {
        heading: 'What you will need to sign up',
        paragraphs: [
          'We keep onboarding light: your installation address and postcode, a contact email and phone number, your date of birth, and how you will pay: Direct Debit or bank transfer. That is it.',
          'There is no hard credit search and no impact on your credit score from signing up with OCCTA.',
        ],
      },
      {
        heading: 'How fast can you get connected?',
        paragraphs: [
          'Most addresses are activated within 7\u201314 working days of order. If your line is already active, switching to OCCTA is usually faster. You will get a confirmed activation date by email before any work happens.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does OCCTA run a hard credit check?',
        answer: 'Any identity, credit or eligibility checks depend on the selected service and current ordering process. The order journey explains what applies before you commit.',
      },
      {
        question: 'Can I get broadband with bad credit in the UK?',
        answer: 'Any identity, credit or eligibility checks depend on the selected service and current ordering process. The order journey explains what applies before you commit.',
      },
      {
        question: 'What if I cannot set up a Direct Debit?',
        answer: 'That is fine. You can pay each invoice by bank transfer instead. We do not take card payments.',
      },
      {
        question: 'Will OCCTA report me to credit agencies?',
        answer: 'We do not report routine broadband payments to credit reference agencies. We only share data where law requires it, for example for serious unpaid debt recovery.',
      },
    ],
    ctaText: 'Check your address',
    ctaLink: '/broadband',
    relatedSlugs: ['no-contract-broadband-uk', 'how-to-get-broadband-with-bad-credit', 'cheap-broadband-uk'],
  },
  {
    slug: 'router-lights-and-broadband-troubleshooting',
    title: 'Router Lights & Broadband Troubleshooting: The Complete UK Guide',
    metaTitle: 'Router Red Light Fix & Broadband Troubleshooting Guide | OCCTA',
    description:
      'What do router lights mean and how do you fix a slow or dropped broadband connection? A plain-English guide to router LEDs, Wi-Fi optimisation and speed troubleshooting for UK homes.',
    keywords:
      'router red light fix, router lights meaning, broadband troubleshooting guide, slow broadband fix, wifi troubleshooting UK, 2.4ghz vs 5ghz, ONT light meaning, router blinking light',
    category: 'broadband',
    categoryLabel: 'Broadband',
    intro:
      'Router acting up? Before you call support, most broadband problems can be spotted from the lights on the front of your router or ONT — and a surprising number of "slow Wi-Fi" complaints are actually fixable in under five minutes. Here is a plain-English walk-through you can use on any standard UK router.',
    sections: [
      {
        heading: 'What Do Router Lights Mean?',
        paragraphs: [
          'Router LEDs are the fastest way to diagnose a broadband issue. The exact labels vary between makes (Zyxel, TP-Link, Fritz!Box, eero, ISP-branded hubs), but the colours follow a very consistent pattern across UK Full Fibre (FTTP) and FTTC connections.',
        ],
        bullets: [
          'Solid green or white — normal. Router is powered on and connected.',
          'Solid blue — often used for a successful internet/PPPoE connection.',
          'Blinking green or white — activity, data is flowing. This is fine.',
          'Solid red — no internet. The router cannot reach the network. Almost always a line issue, a config problem, or an outage.',
          'Blinking red — line detected but authentication or sync is failing. Often fixed by a full 60-second power-off.',
          'Solid orange or amber — connected at a reduced state (e.g. WAN link but no PPPoE, or firmware updating). Wait 5 minutes before power-cycling.',
          'No lights at all — power fault. Check the PSU, socket, and the barrel plug at the router end.',
        ],
      },
      {
        heading: 'ONT Lights (Full Fibre Only)',
        paragraphs: [
          'On Full Fibre (FTTP), you have a second box on the wall called the ONT — Optical Network Terminal. Its lights are separate from your router and matter just as much.',
        ],
        bullets: [
          'PON light solid green — fibre signal is healthy.',
          'PON light off or red — fibre link is down. This is an Openreach/network fault, not your router. Report it.',
          'LOS light red or blinking red — Loss of Signal on the fibre. Do not unplug the fibre cable; raise a fault.',
          'LAN light — should be on when your router is plugged into the ONT.',
        ],
      },
      {
        heading: 'Router Red Light Fix — Step by Step',
        paragraphs: [
          'If your router is showing a solid or blinking red light, try these steps in order before assuming a fault.',
        ],
        bullets: [
          'Power the router off at the socket for a full 60 seconds. Anything shorter and the DSL/PPPoE session may not reset.',
          'Check every cable is firmly seated: power, WAN/DSL, and the cable to your ONT if you are on FTTP.',
          'On FTTC (copper), plug the router directly into the master socket and remove any extension leads or splitters.',
          'Check for a known outage — your provider should have a status page.',
          'If still red after 15 minutes, contact your provider. Do not factory-reset unless asked; you may lose custom Wi-Fi settings.',
        ],
      },
      {
        heading: 'Slow Broadband Fix: Wi-Fi vs Line Speed',
        paragraphs: [
          'Most "slow broadband" complaints are actually Wi-Fi problems, not line problems. To tell them apart, run a speed test on a device plugged into the router with an Ethernet cable. If that speed is close to your plan, the line is fine and the fix is inside your home.',
        ],
        bullets: [
          'Move the router into the open — not in a cupboard, behind the TV, or on the floor.',
          'Keep it at least 1m away from cordless phone bases, baby monitors, and microwaves.',
          'Split 2.4GHz and 5GHz networks if your router allows: use 5GHz for devices in the same room (faster, shorter range) and 2.4GHz for far rooms (slower, longer range, better through walls).',
          'Reboot the router weekly if you notice it slows over time — cheap routers leak memory.',
          'For larger homes, a mesh system or a wired access point in a second room fixes 90% of dead spots.',
        ],
      },
      {
        heading: '2.4GHz vs 5GHz — Which Should You Use?',
        paragraphs: [
          'Modern routers broadcast on two Wi-Fi bands. Understanding the difference is the single biggest DIY improvement most households can make.',
        ],
        bullets: [
          '5GHz — faster (often 3–5× the throughput of 2.4GHz), less crowded, but shorter range and weaker through walls. Best for streaming, video calls, gaming, and any device in the same room as the router.',
          '2.4GHz — slower, but reaches further and passes through walls more easily. Best for smart plugs, doorbells, thermostats, and anything at the far end of the house.',
          'If your router uses one combined name for both bands ("Smart Connect" or "Band Steering"), you usually do not need to change anything. If you keep dropping to slow speeds, splitting the two networks manually gives you control.',
        ],
      },
      {
        heading: 'When to Contact Support',
        paragraphs: [
          'Contact your provider when: the router shows a persistent red light after a full power-cycle, the ONT LOS light is red, wired speed is well below your plan for more than a day, or the connection drops repeatedly at the same time each day. Have your account reference and the current LED pattern to hand — it will save you 10 minutes.',
        ],
      },
    ],
    faqs: [
      { question: 'Why is my router light red?', answer: 'A red router light almost always means the router cannot reach the broadband network. Power it off at the socket for 60 seconds, check the cables, and check for a provider outage. If it is still red after 15 minutes, contact your provider.' },
      { question: 'What does a blinking green light on my router mean?', answer: 'Blinking green (or white) is normal — it shows data is flowing. You only need to worry when a light is red, off, or a colour the manual says is a fault.' },
      { question: 'Should I use 2.4GHz or 5GHz Wi-Fi?', answer: '5GHz is faster but shorter range — use it for devices in the same room as your router. 2.4GHz is slower but reaches further — use it for far rooms and smart-home devices.' },
      { question: 'Does OCCTA support my own router?', answer: 'Yes. OCCTA broadband works with any standard router — bring your own or use the one we supply. We can help configure PPPoE credentials if needed.' },
      { question: 'How do I test if my slow broadband is Wi-Fi or the line?', answer: 'Plug a laptop into the router with an Ethernet cable and run a speed test. If wired speed is close to your plan, the line is fine and the problem is your Wi-Fi setup.' },
    ],
    howTo: {
      name: 'Fix a Router Red Light',
      description: 'Step-by-step method to clear a solid or blinking red light on a UK broadband router before contacting your provider.',
      totalTime: 'PT15M',
      steps: [
        { name: 'Power off for 60 seconds', text: 'Switch the router off at the wall socket and leave it off for a full 60 seconds so the DSL or PPPoE session fully resets.' },
        { name: 'Reseat every cable', text: 'Firmly reconnect the power, WAN or DSL cable, and — on Full Fibre — the cable running to the ONT.' },
        { name: 'Remove extensions (FTTC only)', text: 'On copper FTTC lines, plug the router directly into the master telephone socket and remove any extension leads or splitters.' },
        { name: 'Check for an outage', text: 'Open your provider\'s service status page from a mobile connection to rule out a known network outage in your area.' },
        { name: 'Contact your provider', text: 'If the light is still red after 15 minutes, contact your provider. Do not factory-reset the router unless asked — you may lose your custom Wi-Fi settings.' },
      ],
    },
    ctaText: 'Check broadband at my address',
    ctaLink: '/broadband',
    relatedSlugs: ['no-contract-broadband-uk', 'how-to-switch-broadband', 'digital-voice-uk'],
  },
];

guides.push({
  slug: 'avoiding-broadband-price-rises',
  title: 'How to Avoid Broadband Price Rises (UK 2026 Guide)',
  metaTitle: 'Avoid Broadband Price Rises UK — Price Lock Explained',
  description: 'UK broadband bills keep going up mid-contract. Learn how annual CPI+ price rises work, which providers apply them, and how a Price Lock protects you.',
  keywords: 'broadband price lock, no price rise broadband, avoid broadband price rise, broadband price increase UK, CPI broadband, fixed price broadband UK',
  category: 'broadband',
  categoryLabel: 'Broadband',
  intro: 'UK providers use different price-change policies. For any tariff with a scheduled change, compare the pounds-and-pence amount and timing shown before sign-up. OCCTA Price Lock 24 under contract version 2026.10.1 has no scheduled CPI-, RPI-, inflation-linked or percentage-based increase on the recurring residential broadband subscription.' ,
  sections: [
    {
      heading: 'How UK broadband price rises actually work',
      paragraphs: [
        'UK providers use different price-change policies and these can change. For a fair comparison, check the current Contract Summary or published pre-contract price-change information for the specific tariff rather than relying on historic CPI/RPI practices.',
        'A scheduled price change can affect the total cost only where it is clearly part of the tariff you agree. Compare the pounds-and-pence increase and timing shown before you sign, rather than assuming every provider follows the same annual pattern.',
      ],
    },
    {
      heading: 'Which providers still apply annual price rises?',
      paragraphs: [
        'As of 2026, annual in-contract price rises are standard at:',
      ],
      bullets: [
        'Check BT and EE’s current published price-change terms for the exact tariff being compared.',
        'Sky and NOW Broadband — pounds-and-pence rises confirmed at sign-up.',
        'TalkTalk — annual CPI-linked adjustments on legacy plans.',
        'Check Vodafone’s current published price-change terms for the exact tariff being compared.',
        'Virgin Media — RPI + 3.9% historically; now shown as a fixed pound amount.',
      ],
    },
    {
      heading: 'How OCCTA Price Lock 24 protects you',
      paragraphs: [
        'OCCTA Price Lock 24 is exactly what it sounds like: the monthly price you sign up for is the price you pay for the full 24-month term. No CPI clause, no April uplift, no small-print inflation adjustment.',
        'If you prefer no minimum term, Flex 30 gives you a 30-day rolling option (where eligible) — you can leave any month without an exit fee. Either way, we will not push a mid-contract price rise onto you.',
      ],
    },
    {
      heading: 'Practical steps to avoid a price rise this year',
      paragraphs: [
        'You do not have to accept the annual hike. Here is what actually works:',
      ],
      bullets: [
        'Check your contract end date — if you are out of your minimum term you can switch penalty-free.',
        'Move to a Price Lock provider before the April uplift lands to bank the saving for a full year.',
        'Use the One Touch Switch process — your new provider handles the switch and cancels the old service for you.',
        'Keep the router you paid for; most providers do not require you to return it after 24 months.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Can broadband providers raise my price during a contract?',
      answer: 'Some tariffs include a scheduled price change and some do not. Check the exact pounds-and-pence change and timing in the pre-contract information for the tariff you are considering.',
    },
    {
      question: 'What is a Price Lock broadband plan?',
      answer: 'A Price Lock plan fixes your monthly broadband price for the entire contract term. OCCTA Price Lock 24 fixes the price for 24 months — no inflation clause, no April uplift.',
    },
    {
      question: 'Is no-contract broadband cheaper than fixed price broadband?',
      answer: 'Rolling monthly plans usually cost slightly more per month than a 24-month fixed price plan, but you keep the flexibility to leave any month. If price stability matters more than flexibility, a Price Lock 24 plan is normally the cheaper long-term choice.',
    },
    {
      question: 'When do UK broadband price rises usually happen?',
      answer: 'The timing varies by provider and tariff. Use the current Contract Summary or equivalent pre-contract information for the exact date and amount.',
    },
    {
      question: 'Can I leave my provider if they raise the price?',
      answer: 'Your right to leave depends on the contract change and applicable rules. Check the notice sent by the provider and the pre-contract terms rather than assuming every price change gives, or removes, a penalty-free exit right.',
    },
  ],
  datePublished: '2026-07-18',
  dateModified: '2026-07-18',
  ctaText: 'See Price Lock 24 plans at my address',
  ctaLink: '/broadband',
  relatedSlugs: ['no-contract-broadband-uk', 'cheap-broadband-uk', 'how-to-switch-broadband-uk'],
});

guides.push({
  slug: 'broadband-for-renters',
  title: 'Broadband for Renters: Flexible vs Fixed Terms',
  metaTitle: 'Broadband for Renters UK — No Minimum Term Options',
  description: 'Renting and need broadband? Compare Flex 30 with Price Lock 24, including notice, moving-home treatment, setup and termination-related charges before you sign.',
  keywords: 'broadband for renters, Flex 30 broadband uk, flexible broadband renters, broadband when renting, moving house broadband, broadband exit fees',
  category: 'broadband',
  categoryLabel: 'Broadband',
  intro: 'If you rent, your tenancy may not line up with a 24-month broadband minimum term. This guide explains Flex 30, Price Lock 24, moving-home treatment and the charges that can apply when a service ends or moves.' ,
  sections: [
    {
      heading: 'Why Renting Changes the Broadband Maths',
      paragraphs: [
        'Most UK tenancies run 6 or 12 months, often rolling after that. Most broadband contracts run 18 or 24 months. If your notice period arrives before your contract ends, you are the one left holding the difference.',
        'That gap is why renters end up paying early termination charges — a bill for the remaining months of a service they can no longer use at that address.',
      ],
    },
    {
      heading: 'Your Two Realistic Options',
      paragraphs: ['OCCTA offers both, and the right choice depends on how settled you are:'],
      bullets: [
        'Flex 30 — flexible monthly options available where eligible, with no minimum term. Best if your move date is uncertain.',
        'Price Lock 24 — a fixed 24-month term with the monthly price locked for the whole term. Best if you are staying put and want price certainty.',
        'Rolling monthly usually costs a little more per month; a fixed term usually costs less but commits you.',
        'Either way, the price is shown in pounds and pence before you order, with no April uplift on Price Lock 24.',
      ],
    },
    {
      heading: 'What to Check Before You Order',
      paragraphs: ['Five things renters should confirm before signing anything:'],
      bullets: [
        'Minimum term and notice period — how many days notice you must give.',
        'Early termination charges — how they are calculated if you leave early.',
        'Whether the plan can move with you, and any charge for a new install at the new address.',
        'Setup cost at your specific address — some addresses need an engineer visit.',
        'Whether an engineer needs internal access, which may need your landlord or letting agent to agree.',
      ],
    },
    {
      heading: 'Moving Home: How to Avoid Paying Twice',
      paragraphs: [
        'On a flexible monthly plan, give notice as soon as your move date is confirmed and order at the new address so the two overlap by a few days rather than a few weeks.',
        'On a fixed term, ask about transferring the service to the new address instead of cancelling — a transfer normally keeps your existing terms, while a cancellation can trigger the remaining-term charge.',
      ],
    },
    {
      heading: 'Landlord and Property Questions',
      paragraphs: [
        'You do not usually need permission to order broadband that uses existing sockets. You may need it where new cabling, a new external box, or drilling is involved — that is a change to the property, not just a service.',
        'If the property already has a working socket from a previous tenant, activation is often faster and cheaper than a fresh install.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Can renters get broadband without a long contract?',
      answer: 'Yes. Flexible monthly options are available where eligible, with no minimum term, so you are not committed beyond the month you are in.',
    },
    {
      question: 'Will I pay an exit fee if I move out?',
      answer: 'On OCCTA Flex 30 there is no remaining-month ETF, although separately valid network charges may apply. On Price Lock 24, an ETF may apply during the minimum term using the fair-loss method in the accepted agreement. Moving-home options and installation requirements should be checked before deciding to cancel.' ,
    },
    {
      question: 'Do I need my landlord\u2019s permission for broadband?',
      answer: 'Not normally if the property already has a usable socket. You should ask if the install needs new cabling, drilling, or an external box fitted, as that alters the property.',
    },
    {
      question: 'Can I take my broadband to a new rented address?',
      answer: 'Usually yes, subject to availability at the new address. Tell us your move date as early as you can so the new line is ready before you hand back the keys.',
    },
    {
      question: 'Is flexible broadband more expensive than a fixed term?',
      answer: 'Per month, usually slightly. Over a tenancy that ends early, it is often cheaper overall because you avoid remaining-term charges.',
    },
  ],
  datePublished: '2026-08-06',
  dateModified: '2026-08-06',
  ctaText: 'Check availability at my address',
  ctaLink: '/broadband',
  relatedSlugs: ['no-contract-broadband-uk', 'broadband-for-students', 'how-to-switch-broadband-uk'],
});

export const getGuideBySlug = (slug: string): Guide | undefined =>
  guides.find((g) => g.slug === slug);

export const getGuidesByCategory = (category: Guide['category']): Guide[] =>
  guides.filter((g) => g.category === category);

export const getRelatedGuides = (guide: Guide): Guide[] =>
  guide.relatedSlugs.map((s) => guides.find((g) => g.slug === s)).filter(Boolean) as Guide[];
