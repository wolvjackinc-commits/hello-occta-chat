import type { SeoArticle } from "@/data/seoArticles";

const CHECK = {
  label: "Check broadband at your address",
  to: "/order",
  description: "Choose the exact property to confirm availability, estimated speed and order-specific pricing.",
};

const BROADBAND = {
  label: "OCCTA broadband",
  to: "/broadband",
  description: "Compare OCCTA broadband options before checking your address.",
};

const VOICE = {
  label: "OCCTA Digital Home Phone",
  to: "/landline",
  description: "Learn how OCCTA home phone service works over broadband.",
};

const SWITCH = {
  label: "Switch broadband to OCCTA",
  to: "/switching",
  description: "Understand the switching journey and what to check before ordering.",
};

const HELP = {
  label: "OCCTA Help Centre",
  to: "/help",
  description: "Step-by-step setup, broadband, billing and Digital Voice help.",
};

const OFCOM_DIGITAL =
  "https://www.ofcom.org.uk/phones-and-broadband/landline-phones/upgrading-landlines-to-digital-technology";
const OFCOM_PROTECT =
  "https://www.ofcom.org.uk/phones-and-broadband/landline-phones/protecting-customers-during-the-migration-to-digital-landlines";
const OFCOM_SWITCH =
  "https://www.ofcom.org.uk/phones-and-broadband/switching-provider/switching-broadband-provider";
const OFCOM_LANDLINE_SWITCH =
  "https://www.ofcom.org.uk/phones-and-broadband/switching-provider/switching-landline";
const OFCOM_SOCIAL =
  "https://www.ofcom.org.uk/phones-and-broadband/saving-money/social-tariffs";
const OFCOM_MONEY =
  "https://www.ofcom.org.uk/phones-and-broadband/saving-money/money-saving-tips-for-phone-broadband-and-pay-tv";
const OFCOM_CONTRACT =
  "https://www.ofcom.org.uk/phones-and-broadband/switching-provider/checklist-when-taking-out-new-phone-or-broadband-contract";
const OFCOM_SPEEDS =
  "https://www.ofcom.org.uk/phones-and-broadband/coverage-and-speeds/broadband-speeds-code-practice";
const OPENREACH_SWITCH =
  "https://www.openreach.com/news/openreach-warns-businesses-just-six-months-left-before-the-uks-old-phone-network-is-switched-off/";
const OPENREACH_DIGITAL =
  "https://www.openreach.com/help-and-support/Upgrading-the-UK-to-digital-phone-lines-for-my-home-or-business";
const GOV_PSTN_CHARTER =
  "https://www.gov.uk/government/publications/public-switched-telephone-network-charter/public-switched-telephone-network-charter";
const GOV_NETWORK_CHARTER =
  "https://www.gov.uk/government/publications/pstn-network-operator-charter/pstn-network-operators-charter";

const AUTHOR = "OCCTA Telecom Team";
const REVIEWER = "OCCTA Compliance and Product Team";
const DATE = "2026-08-07";

export const seoGrowthArticles: SeoArticle[] = [
  {
    slug: "landline-switch-off-2027-uk",
    category: "voice",
    title: "UK Landline Switch Off 2027: What You Need to Do | OCCTA",
    metaDescription:
      "The old UK phone network is due to retire on 31 January 2027. Learn what the landline switch-off means, what to check and how digital home phone works.",
    h1: "UK landline switch-off 2027: what you need to do before January",
    shortAnswer:
      "The old Public Switched Telephone Network is due to retire on 31 January 2027. Most home-phone users will move to a digital voice service that uses broadband, so now is the time to check your phone, number, telecare equipment and power-cut needs.",
    intro:
      "The UK landline switch-off is no longer a distant technology project. Openreach says the old copper-based phone network is due to retire on 31 January 2027 and estimated in July 2026 that around 1.5 million lines were still operating on it. If you still use a traditional wall-socket landline, this guide explains the practical checks to make now.",
    sections: [
      {
        heading: "What is actually being switched off?",
        body:
          "The change concerns the old analogue Public Switched Telephone Network, commonly called the PSTN. Traditional phone calls have historically travelled over this network. As it retires, providers are moving customers to digital voice services, where calls are carried using an internet connection. Your phone number may still look the same and you can still use a home telephone, but the equipment and route behind the call are different.",
      },
      {
        heading: "The key date is 31 January 2027",
        body:
          "Openreach has said its old phone network is due to be retired on 31 January 2027. Individual customer migrations happen through communications providers, so do not disconnect a working service simply because the date is approaching. Instead, identify who supplies your current landline, ask what migration is planned for your line and check what equipment you use before any change is made.",
      },
      {
        heading: "Check every device connected to the old phone socket",
        body:
          "Do not think only about the handset. Some homes use the telephone line for personal alarms, telecare, monitored alarms, fax machines, door-entry systems or other specialist devices. Compatibility with a digital service must be checked with the device supplier. Known telecare users require particular protection during migration, so tell both your telecom provider and telecare provider before anything is changed.",
      },
      {
        heading: "Digital landlines depend on power",
        body:
          "A traditional analogue phone could often continue working during a local power cut because the line was powered from the network. Digital voice normally depends on powered equipment such as a router and, on full fibre, an optical network terminal. If you rely on your landline to contact emergency services and do not have a reliable alternative, tell your provider so that appropriate resilience can be considered.",
      },
      {
        heading: "Can you keep your existing number?",
        body:
          "Number transfer is often possible, but it should be checked for the specific order rather than assumed. If keeping your number matters, make that clear before the new service is finalised and do not cancel the old line independently unless your provider tells you to. A coordinated switch gives the best chance of preserving the number and reducing disruption.",
      },
      {
        heading: "What should you do now?",
        body:
          "Write down your current provider, telephone number, any devices connected to the line and whether anyone in the household depends on the landline during emergencies. Then check broadband availability at the address and discuss the correct digital home-phone option. You do not need to buy the fastest broadband simply because your landline is changing; choose a connection that fits the household and the services that need to work.",
      },
    ],
    faqs: [
      {
        question: "When is the UK landline switch-off?",
        answer:
          "Openreach says its old PSTN phone network is due to retire on 31 January 2027. Customer migrations are managed by communications providers, so check the plan for your own line.",
      },
      {
        question: "Will my home phone stop working in 2027?",
        answer:
          "A traditional analogue service cannot continue indefinitely on the retiring network, but home-phone service can continue using digital voice. Your provider should explain what changes are needed for your line and equipment.",
      },
      {
        question: "Do I need broadband for a digital landline?",
        answer:
          "Digital voice is delivered using an internet connection. Your provider may supply the broadband and router needed for the phone service, depending on the product and your circumstances.",
      },
      {
        question: "What if I use a personal alarm or telecare device?",
        answer:
          "Tell your telecom and telecare providers before migration. Government charters say known telecare customers should not be migrated until a compatible, functioning telecare solution has been confirmed.",
      },
    ],
    related: [VOICE, CHECK, { label: "Digital landline and power cuts", to: "/learn/digital-landline-power-cut" }, { label: "Help an elderly parent with the landline switch", to: "/learn/help-parents-landline-switch" }, { label: "PSTN switch-off checklist for businesses", to: "/learn/pstn-switch-off-business-checklist" }],
    keywords:
      "landline switch off 2027, UK landline switch off, PSTN switch off 2027, digital landline 2027, old phone line switch off, BT landline switch off 2027",
    authorName: AUTHOR,
    reviewedBy: REVIEWER,
    datePublished: DATE,
    dateModified: DATE,
    sources: [
      { label: "Openreach: old phone network retirement update, 31 July 2026", url: OPENREACH_SWITCH },
      { label: "Ofcom: landlines going digital", url: OFCOM_DIGITAL },
      { label: "GOV.UK: PSTN Network Operator's Charter", url: GOV_NETWORK_CHARTER },
    ],
  },
  {
    slug: "what-happens-to-my-landline-in-2027",
    category: "voice",
    title: "What Happens to My Landline in 2027? UK Guide | OCCTA",
    metaDescription:
      "Wondering what happens to your landline in 2027? Learn what changes, what stays the same, how your phone connects and what to check before migration.",
    h1: "What happens to my landline in 2027?",
    shortAnswer:
      "Your home phone does not have to disappear when the old phone network retires. The main change is that calls move from the analogue PSTN to a digital voice service, usually through your broadband router or other provider-supplied equipment.",
    intro:
      "Many people hear 'landline switch-off' and assume their home phone number or handset will simply vanish. That is not the aim. The underlying network is changing. This page explains what a normal household should expect and which situations need extra preparation.",
    sections: [
      {
        heading: "The wall socket is no longer the centre of the phone service",
        body:
          "On a digital service, the phone generally connects through provider equipment rather than receiving an analogue voice signal directly from the old wall socket. Depending on the router and service, an existing handset may plug into the router or an adapter may be required. Check the exact instructions supplied with your service before moving cables.",
      },
      {
        heading: "Your number may be transferable",
        body:
          "A move to digital voice does not automatically mean changing your telephone number. Number transfer is commonly supported, but it depends on the specific line, provider and order. If the number is important to you, state that at the start of the order and keep the old service active until the transfer process is confirmed.",
      },
      {
        heading: "Calls use broadband, but you do not need to become a technology expert",
        body:
          "The technical term you may hear is Voice over Internet Protocol, or VoIP. In practice, the provider manages the service while the customer continues to make and receive calls with a telephone. You should not need to configure network settings just to use a normal provider-managed digital home-phone service.",
      },
      {
        heading: "Power-cut behaviour changes",
        body:
          "Routers and fibre equipment need mains electricity. That means a digital landline can stop during a power cut unless there is backup power. If the household relies on the landline for emergency contact because mobile service is unavailable or unsuitable, tell the provider before migration and ask what resilience arrangement applies.",
      },
      {
        heading: "Older alarms and telecare need a compatibility check",
        body:
          "Equipment that uses tones, line voltage or other characteristics of the analogue network may not behave in the same way on a digital service. This includes some telecare and alarm systems. Do not test a safety-critical alarm by simply unplugging the old line; contact the device provider and arrange a controlled compatibility check.",
      },
      {
        heading: "A simple migration checklist",
        body:
          "Before changing: list every device on the phone line; decide whether you want to keep the number; note any vulnerability, telecare or emergency-call dependency; check broadband availability; and ask who will provide the router, adapter and setup support. Keeping those five points together avoids most of the confusion around the 2027 change.",
      },
    ],
    faqs: [
      { question: "Can I still have a home phone after 2027?", answer: "Yes. Home-phone services can continue using digital voice rather than the retiring analogue PSTN." },
      { question: "Can I use my existing telephone handset?", answer: "Often yes, but connection methods differ. Some handsets plug into a compatible router or adapter. Check the provider's equipment instructions before relying on an existing phone." },
      { question: "Will my wall phone socket still work?", answer: "The old socket may no longer carry an analogue voice service. The phone may instead connect through the broadband router or other provider equipment." },
      { question: "Should I cancel my old landline before switching?", answer: "Usually no. If you are moving provider or keeping a number, let the switching process coordinate the change so that you do not accidentally lose the number or service early." },
    ],
    related: [VOICE, { label: "UK landline switch-off 2027", to: "/learn/landline-switch-off-2027-uk" }, { label: "Keeping your landline number", to: "/learn/keep-landline-number-digital-switch" }, HELP, { label: "PSTN switch-off checklist for businesses", to: "/learn/pstn-switch-off-business-checklist" }],
    keywords:
      "what happens to my landline in 2027, will my landline stop working, digital phone line UK, landline going digital, home phone after PSTN switch off",
    authorName: AUTHOR,
    reviewedBy: REVIEWER,
    datePublished: DATE,
    dateModified: DATE,
    sources: [
      { label: "Ofcom: upgrading landlines to digital technology", url: OFCOM_DIGITAL },
      { label: "Openreach: upgrading the UK to digital phone lines", url: OPENREACH_DIGITAL },
    ],
  },
  {
    slug: "digital-landline-power-cut",
    category: "voice",
    title: "Digital Landline Power Cut: Will Your Phone Work? | OCCTA",
    metaDescription:
      "Digital landlines usually need mains power. Learn what happens in a power cut, who may need battery backup and what to tell your provider before migration.",
    h1: "Will a digital landline work during a power cut?",
    shortAnswer:
      "Usually not without backup power. Digital voice depends on powered equipment such as a router and, for full fibre, an ONT. If you rely on the landline for emergency calls and have no reliable alternative, tell your provider before migration.",
    intro:
      "Power resilience is one of the most important differences between a traditional analogue phone and a digital landline. For most households a mobile phone provides a practical backup. For people who depend on the landline, the answer requires more planning.",
    sections: [
      {
        heading: "Why digital voice needs electricity",
        body:
          "A digital call travels through equipment inside the home. The router needs power, and a full-fibre connection also uses an optical network terminal. If either loses power, the voice service may become unavailable even though the fibre or broadband network outside the property is still working.",
      },
      {
        heading: "Who should tell their provider?",
        body:
          "Tell your provider if the landline is your only dependable way to contact emergency services, if mobile coverage is poor, or if disability, health, age or other circumstances make a mobile alternative unsuitable. Do this before migration rather than waiting for the first power cut.",
      },
      {
        heading: "Ofcom's minimum emergency-call resilience expectation",
        body:
          "Ofcom says providers must provide at least one hour of power resilience for consumers who need their landline to call emergency services during a power cut, and this should be provided free of charge to those landline-dependent customers. Providers may use different technical solutions, so ask what is available for your service and circumstances.",
      },
      {
        heading: "Battery backup is not the same as whole-home backup",
        body:
          "A backup unit normally powers specific communications equipment for a limited period. It does not keep every cordless handset, extension, Wi-Fi device or household appliance running. Check which equipment the backup supports, how long it is designed to last and how you know when the battery needs replacement.",
      },
      {
        heading: "Cordless phones can be a hidden weak point",
        body:
          "A cordless DECT base station normally needs mains electricity. Even if the router has backup power, the cordless base may not. A provider or accessibility adviser may recommend an alternative arrangement, such as a compatible corded handset connected to the powered voice port, depending on the service design.",
      },
      {
        heading: "Make a simple household outage plan",
        body:
          "Keep a charged mobile where possible, know how to contact emergency services, keep provider support details somewhere accessible and test any approved backup arrangement periodically. If the household uses telecare or a personal alarm, the alarm provider should be involved in the plan as well.",
      },
    ],
    faqs: [
      { question: "Does Digital Voice work in a power cut?", answer: "Not normally unless the router and any required fibre equipment have backup power." },
      { question: "Can I get battery backup for a digital landline?", answer: "If you depend on the landline for emergency calls, healthcare or telecare, tell your provider. The provider should assess your circumstances and discuss an appropriate resilience or alternative communication solution; do not assume one battery product is suitable for every household." },
      { question: "Will a cordless phone work during a power cut?", answer: "A cordless base usually needs electricity, so it may stop even if other communications equipment has backup power. Check the complete setup, not only the router." },
      { question: "What if I have no mobile signal at home?", answer: "Tell your provider before the migration. Poor or unavailable mobile coverage can be important when deciding what emergency-call resilience is appropriate." },
    ],
    related: [VOICE, { label: "Landline switch-off 2027", to: "/learn/landline-switch-off-2027-uk" }, { label: "Telecare and digital landlines", to: "/learn/telecare-personal-alarm-digital-landline" }, HELP],
    keywords:
      "digital landline power cut, digital voice power cut, will digital phone work in power cut, landline battery backup UK, VoIP emergency calls power cut",
    authorName: AUTHOR,
    reviewedBy: REVIEWER,
    datePublished: DATE,
    dateModified: DATE,
    sources: [
      { label: "Ofcom: protecting customers during digital landline migration", url: OFCOM_PROTECT },
      { label: "GOV.UK: Public Switched Telephone Network charter", url: GOV_PSTN_CHARTER },
    ],
  },
  {
    slug: "telecare-personal-alarm-digital-landline",
    category: "voice",
    title: "Telecare & Personal Alarms on Digital Landlines | OCCTA",
    metaDescription:
      "Use a personal alarm, lifeline or telecare device? Check compatibility before the 2027 landline switch and involve both your telecom and telecare providers.",
    h1: "Telecare, personal alarms and the digital landline switch",
    shortAnswer:
      "If a personal alarm or telecare device uses your old phone line, do not migrate it by assumption. Tell both providers and confirm that the alarm has a compatible, functioning solution before the analogue service is removed.",
    intro:
      "Telecare deserves a separate plan from an ordinary telephone. A home-phone call failing is inconvenient; a safety alarm failing can be dangerous. Government and industry charters therefore place specific protections around known telecare customers during the move away from the PSTN.",
    sections: [
      {
        heading: "What counts as telecare?",
        body:
          "Telecare can include pendant alarms, lifeline units, fall detectors, monitored emergency buttons and other devices that connect a person to a monitoring centre. Some older units communicate using the analogue telephone line. Newer systems may use mobile or IP connectivity instead.",
      },
      {
        heading: "Do not assume an analogue alarm will work on VoIP",
        body:
          "Some devices may work through a digital voice adapter while others need reconfiguration or replacement. The only safe answer comes from the telecare provider or equipment supplier. Ask them to confirm the exact model and the connection method that will be used after migration.",
      },
      {
        heading: "Known telecare customers have specific migration protections",
        body:
          "The 2026 network-operator charter says known telecare customers should not be migrated to digital landline service without confirmation that a compatible and functioning telecare solution is in place. Communications-provider commitments similarly emphasise protecting vulnerable customers and telecare users during migration.",
      },
      {
        heading: "Tell the telecom provider before the order changes",
        body:
          "Do not wait until the installation appointment. When discussing a new broadband or digital home-phone service, say clearly that a telecare device is connected. Give the device supplier a chance to inspect, replace or reconfigure the unit and arrange any test call required by the monitoring centre.",
      },
      {
        heading: "Power resilience must be considered too",
        body:
          "Even a compatible digital telecare solution may depend on mains-powered networking equipment. Ask how the alarm communicates during a power cut and whether it has its own battery or mobile backup. The telecom provider's backup arrangement and the telecare device's backup arrangement are separate questions.",
      },
      {
        heading: "A safe sequence for families and carers",
        body:
          "First identify the telecare provider and device. Second tell the telecom provider about it. Third obtain written or recorded confirmation of the migration plan. Fourth arrange installation or equipment replacement. Fifth complete the provider's test procedure before the old connection is withdrawn. Keep emergency contact details available throughout the change.",
      },
    ],
    faqs: [
      { question: "Will my personal alarm work on a digital phone line?", answer: "It depends on the device and service. Ask the telecare provider to confirm compatibility and the required connection method before the old line is removed." },
      { question: "Should a telecare user be moved to digital voice automatically?", answer: "Government charters say known telecare users should not be migrated until a compatible, functioning telecare solution has been confirmed." },
      { question: "Do telecare devices need power backup?", answer: "Many do. Check both the alarm device and the broadband/router equipment. They may have separate battery or mobile-backup arrangements." },
      { question: "Who should I contact first?", answer: "Contact both the telecom provider and the telecare provider. Each controls a different part of the end-to-end service." },
    ],
    related: [{ label: "Digital landline power cuts", to: "/learn/digital-landline-power-cut" }, { label: "Help a parent with the switch", to: "/learn/help-parents-landline-switch" }, VOICE, HELP],
    keywords:
      "telecare digital landline, personal alarm digital phone line, lifeline PSTN switch off, elderly alarm digital voice, telecare 2027 landline switch",
    authorName: AUTHOR,
    reviewedBy: REVIEWER,
    datePublished: DATE,
    dateModified: DATE,
    sources: [
      { label: "GOV.UK: PSTN Network Operator's Charter", url: GOV_NETWORK_CHARTER },
      { label: "GOV.UK: Public Switched Telephone Network charter", url: GOV_PSTN_CHARTER },
      { label: "Ofcom: protecting customers during migration", url: OFCOM_PROTECT },
    ],
  },
  {
    slug: "keep-landline-number-digital-switch",
    category: "voice",
    title: "Can I Keep My Landline Number After the Digital Switch? | OCCTA",
    metaDescription:
      "Want to keep your home phone number when moving to digital voice? Learn how number transfer works, what not to cancel and what to confirm before switching.",
    h1: "Can I keep my landline number after the digital switch?",
    shortAnswer:
      "Often, yes. Moving from an analogue landline to digital voice does not automatically require a new number, but number transfer depends on the specific service and order. Make number retention a requirement before the switch starts.",
    intro:
      "A long-held home number can matter for family, doctors, friends, care services and business contacts. The safest approach is to treat keeping the number as part of the order from the beginning rather than trying to recover it after the old service has been cancelled.",
    sections: [
      {
        heading: "Digital technology does not automatically change the number",
        body:
          "The underlying call technology can change while the familiar geographic number remains the same. What matters is whether the current number can be transferred or retained on the chosen digital voice service. Your new provider should confirm this for the actual order.",
      },
      {
        heading: "Do not cancel the old line first",
        body:
          "If keeping the number is important, do not independently cease the existing service before a transfer has been arranged. Cancelling too early can make number recovery more difficult or impossible. Let the provider's migration or switching process coordinate the old and new services.",
      },
      {
        heading: "Give the number exactly as it appears on the account",
        body:
          "Switching systems match information from the old and new providers. Use the correct service address, current provider and telephone number. If account details have changed recently, resolve discrepancies before the switch where possible.",
      },
      {
        heading: "One Touch Switch can simplify a provider change",
        body:
          "For eligible residential broadband and landline switches, Ofcom's One Touch Switch process means the customer normally contacts the new provider and the providers coordinate the transfer. The old provider sends important switching information, including any implications of leaving.",
      },
      {
        heading: "Special services need separate checks",
        body:
          "Keeping the telephone number does not prove that every device attached to the old line is compatible with digital voice. Telecare, alarms and other specialist equipment still need their own compatibility plan even when the number remains unchanged.",
      },
      {
        heading: "What to ask before you place the order",
        body:
          "Ask: can this exact number be retained; which service will carry it; when will the transfer occur; is any action required from you; and what happens if the transfer cannot be completed as planned. Keep the order confirmation until incoming and outgoing calls have been tested on the new service.",
      },
    ],
    faqs: [
      { question: "Can I keep my old landline number with digital voice?", answer: "Often yes, but the provider must confirm that the exact number can be retained or transferred on the chosen service." },
      { question: "Should I cancel my old provider before porting my number?", answer: "Usually no. Let the switch or number-transfer process coordinate the change so the number is not accidentally lost." },
      { question: "Does One Touch Switch include landlines?", answer: "Ofcom says One Touch Switch covers eligible residential broadband and landline switching, with the new provider arranging the switch." },
      { question: "Will keeping my number keep my alarm working?", answer: "No. Number retention and device compatibility are separate. Telecare or alarm equipment must still be checked for digital-line compatibility." },
    ],
    related: [VOICE, SWITCH, { label: "One Touch Switch guide", to: "/learn/one-touch-switch-broadband-guide" }, { label: "Landline switch-off 2027", to: "/learn/landline-switch-off-2027-uk" }],
    keywords:
      "keep landline number digital switch, can I keep my landline number, port landline number UK, keep home phone number VoIP, digital voice number transfer",
    authorName: AUTHOR,
    reviewedBy: REVIEWER,
    datePublished: DATE,
    dateModified: DATE,
    sources: [
      { label: "Ofcom: switching landline provider", url: OFCOM_LANDLINE_SWITCH },
      { label: "Ofcom: landlines going digital", url: OFCOM_DIGITAL },
    ],
  },
  {
    slug: "help-parents-landline-switch",
    category: "voice",
    title: "Helping Elderly Parents With the Landline Switch | OCCTA",
    metaDescription:
      "Helping an elderly parent with the digital landline switch? A plain checklist for telecare, power cuts, keeping their number, scam calls and consent.",
    h1: "Helping an elderly parent or relative with the digital landline switch",
    shortAnswer:
      "Start with what the landline is used for, then check four things before anything changes: any telecare or pendant alarm, how they would call 999 in a power cut, whether they want to keep their number, and who they trust to help with the account. For many homes the switch is as simple as plugging the phone into the broadband router, but those checks matter more than the equipment.",
    intro:
      "Many landline-switch questions are handled by sons, daughters, carers or neighbours rather than the account holder alone. You don't need to explain 'VoIP' or 'PSTN'. What helps is a calm conversation about what the phone does for them, and a short list of things to check with their phone provider and any alarm company. This guide gives you that list, the rules providers are expected to follow, and what to check on switch day.",
    sections: [
      {
        heading: "What is changing, and when",
        body:
          "The UK's old analogue phone network (the PSTN) is being retired, and home phones are moving to digital lines that carry calls over a broadband connection. GOV.UK says landlines and other devices that rely on the old network need to be upgraded by January 2027, and Openreach is aiming to finish by 31 January 2027. In December 2026 ISPreview reported Openreach's figure of just under 800,000 lines still to move, and said remaining lines will not face a hard disconnection at the end of January: some will move to a temporary emergency voice service instead. That is a safety net, not a reason to wait. Sorting things out now, while you can choose the timing, is far less stressful than a rushed change later.",
      },
      {
        heading: "Start with what the phone is used for",
        body:
          "Before you look at any products, write down everything the landline does. Some people use it mainly for family calls. Others rely on it to reach their GP, carers or a pendant alarm, or because mobile signal in the house is poor. Note anything else plugged into the phone socket too, such as a telecare base unit, an older burglar alarm or a door-entry system. The safest plan is built around what must keep working, not around which package is cheapest or fastest. A digital phone does not by itself need a very fast connection, so there is no reason to buy more speed than the household would use for other things.",
      },
      {
        heading: "Check for telecare and pendant alarms first",
        body:
          "A pendant, fall detector or lifeline unit is not just another phone, and older analogue units may not work reliably on a digital line. Find the alarm company's name (it is usually on the base unit or in the paperwork), call them and ask whether the device works on digital lines or needs replacing. Then tell the phone provider about it before the switch. Under the PSTN charter agreed with government, providers have committed that no telecare user will be moved to a digital line until the provider, the customer or the telecare company has confirmed that a compatible, functioning solution is in place. Age UK advises against buying a new analogue alarm now. After the switch, ask the alarm company to help you run a test alert so you know it actually gets through.",
      },
      {
        heading: "Plan for power cuts without causing alarm",
        body:
          "A digital home phone runs through the broadband router, and the router needs mains electricity, so in a power cut the phone stops working unless there is battery back-up. A cordless phone's base station needs mains power too. Ofcom's guidance says providers should have at least one way to reach the emergency services for at least one hour during a power cut, offered free of charge to people who are at risk because they depend on their landline. If your parent has no mobile phone, or no reliable signal at home, say so clearly when the new service is ordered so the provider can look at back-up options. A charged mobile kept somewhere easy to find is still the simplest back-up for most people.",
      },
      {
        heading: "Check whether there is broadband in the home",
        body:
          "Digital home phones work over a broadband connection. If your parent already has broadband, GOV.UK says the change may be as simple as plugging the phone into the router instead of the wall socket, although some homes need an engineer visit. If they have never had broadband and don't want the internet, explain that the line still uses broadband technology even if they only ever make calls. GOV.UK also says people without broadband may be offered an interim dedicated landline service until a digital option is available or until 2030, whichever comes sooner, so ask their current phone provider what applies to them before agreeing to anything new.",
      },
      {
        heading: "Keep the number they know",
        body:
          "Many older people have had the same number for decades, and friends, family and their GP all have it. Age UK says that in most cases you can keep your current number when the line goes digital. Make keeping the number a clear requirement at the start of any order, and don't cancel the old line yourself while a move is being arranged, because cancelling first can mean losing the number. When you move to a new provider, the new provider arranges the number transfer.",
      },
      {
        heading: "Make the handset easy to use",
        body:
          "Most standard corded and cordless phones keep working after the switch: they plug into the phone port on the router rather than the wall socket. If your parent struggles with small buttons or hearing calls, this is a good moment to choose a big-button or amplified phone. Remember that a cordless phone's base needs mains power, so a cordless phone on its own is not a power-cut plan. Put a small label on the router's phone port so that anyone visiting can plug the phone back in if it gets moved.",
      },
      {
        heading: "Watch out for switchover scams",
        body:
          "Criminals use the switchover as a cover story. Which? has reported cold calls claiming to be from BT that ask for personal and payment details and threaten to disconnect the landline immediately. Which? says the switchover itself involves no fees and that legitimate organisations don't use pressure tactics, and Age UK warns that scams can arrive by phone, email or on the doorstep, including people selling equipment that isn't needed. Agree a simple rule with your parent: never give bank details, passwords or codes to anyone who calls, hang up, and call the provider back on the number printed on a bill. OCCTA never takes card payments, never asks for passwords or one-time codes, and its bank details never change.",
      },
      {
        heading: "Helping with the account: consent and nominated contacts",
        body:
          "You can help with research, equipment and setting things up, but a provider usually needs the account holder's permission before it discusses their account with you or makes changes. Ask the provider how to add a nominated contact or register a power of attorney. At OCCTA, an account holder can nominate someone to speak to us on their behalf, and we can add a registered power of attorney to the account. Ask about extra support too: OCCTA provides large print, braille or audio on request, free of charge, and takes calls through Relay UK. Telling us about extra needs is free and confidential, and no evidence is needed.",
      },
      {
        heading: "A switch-day checklist",
        body:
          "On the day the line goes digital, stay with your parent or call them afterwards and go through a few checks together. Make a call out and ask someone to ring back in. If there is an alarm, ask the alarm company to help run a test alert. Check that the phone is plugged into the router's phone port, not the wall socket, and that caller display and voicemail work if they use them. Make sure the mobile is charged, that they know who to call if the phone stops working, and that the provider's support number is written down somewhere easy to find. Keep the alarm paperwork and old handset until everything has worked for a week or two.",
      },
      {
        heading: "How OCCTA can help",
        body:
          "OCCTA Digital Home Phone is an add-on to OCCTA broadband, from £4.95 a month where eligible, and most existing phones plug straight into the router. You can keep your existing number. If anyone in the home relies on the line for telecare or safety, tell us when you order so we can discuss back-up options. Start by checking broadband at the address: the order journey confirms availability, speed and price for that property before you accept. Payment is by Direct Debit or bank transfer only.",
      },
    ],
    faqs: [
      { question: "Can I arrange a digital landline for my elderly parent?", answer: "You can research options, prepare equipment and help on the day. The provider will usually need the account holder's consent before discussing the account with you or making changes, through a nominated-contact arrangement or a registered power of attorney." },
      { question: "Does my parent need to use the internet to have a digital phone?", answer: "No. A digital home phone is used like a normal phone. The calls travel over a broadband connection, but your parent doesn't need to browse the internet or use a computer." },
      { question: "Will their phone work in a power cut?", answer: "Not on its own. The router needs mains power, so a digital phone stops working in a power cut unless it has battery back-up. Ofcom's guidance says providers should offer at least one way to reach the emergency services for at least one hour, free of charge to people who depend on their landline. Keep a charged mobile as well." },
      { question: "What should we do if they have a pendant alarm?", answer: "Contact the alarm company to check the device works on digital lines, then tell the phone provider before the switch. Under the PSTN charter, telecare users should not be moved until a compatible, functioning solution is confirmed." },
      { question: "Can they keep their phone number?", answer: "In most cases, yes. Ask for it at the start of the order and don't cancel the old line until the number has moved." },
      { question: "What if they don't have broadband and don't want it?", answer: "Ask their current phone provider what it offers. GOV.UK says people without broadband may get an interim dedicated landline service until a digital option is available or 2030, whichever is sooner. OCCTA Digital Home Phone needs OCCTA broadband, so it isn't a phone-only service." },
      { question: "Someone rang saying the landline will be cut off unless they pay. Is that real?", answer: "Treat it as a scam. Hang up, don't give any details, and call the provider on the number from a bill. Which? says the switchover itself involves no fees and genuine organisations don't use pressure tactics. If bank details were given, call the bank straight away." },
      { question: "Is there a deadline?", answer: "Openreach is aiming to finish moving lines by 31 January 2027. Lines that haven't moved by then are not expected to be cut off on the day, but sorting it out early means you choose the timing." },
    ],
    related: [
      VOICE,
      CHECK,
      { label: "Telecare and personal alarms", to: "/learn/telecare-personal-alarm-digital-landline" },
      { label: "Digital landline power cuts", to: "/learn/digital-landline-power-cut" },
      { label: "Broadband for pensioners and older people", to: "/learn/broadband-for-pensioners-uk" },
      { label: "Extra help and accessible formats", to: "/help/vulnerable-customer-support" },
      { label: "Add a nominated contact", to: "/help/authorised-account-holder" },
    ],
    keywords:
      "helping elderly with landline switch, help elderly parents digital landline, digital landline for elderly, elderly digital phone switchover, help parents landline switch, landline switch off 2027 elderly",
    authorName: AUTHOR,
    reviewedBy: REVIEWER,
    datePublished: DATE,
    dateModified: "2026-12-18",
    sources: [
      { label: "GOV.UK: moving landlines to digital technologies", url: "https://www.gov.uk/guidance/moving-landlines-to-digital-technologies" },
      { label: "GOV.UK: Public Switched Telephone Network charter", url: GOV_PSTN_CHARTER },
      { label: "Ofcom: guidance on access to emergency services in a power cut", url: "https://www.ofcom.org.uk/__data/assets/pdf_file/0016/123118/guidance-emergency-access-power-cut.pdf" },
      { label: "Age UK: changes to landline telephones", url: "https://www.ageuk.org.uk/information-advice/money-legal/consumer-issues/changes-to-landline-telephones/" },
      { label: "Which?: scam BT calls demanding payment for the digital landline switchover", url: "https://www.which.co.uk/news/article/scam-bt-calls-demanding-payment-for-digital-landline-switchover-a5bXA2n7pMqD" },
      { label: "ISPreview: Openreach update on lines still to switch (11 December 2026)", url: "https://www.ispreview.co.uk/index.php/2026/12/openreach-warn-800000-legacy-uk-phone-lines-yet-to-make-digital-switch.html" },
    ],
  },
  {
    slug: "broadband-for-pensioners-uk",
    category: "broadband",
    title: "Broadband for Pensioners & Older People: UK Guide | OCCTA",
    metaDescription:
      "A practical UK broadband guide for pensioners and older people covering speed, home phone, social tariffs, simple setup, support and the 2027 landline switch.",
    h1: "Broadband for pensioners and older people: what actually matters?",
    shortAnswer:
      "The best broadband for an older customer is not automatically the fastest package. Prioritise a sensible monthly cost, simple equipment, reliable support, the right contract terms, any home-phone requirement and extra help where the customer is vulnerable or uses telecare.",
    intro:
      "Searching for 'broadband for pensioners' often produces complicated deal tables. A better starting point is the person's real household: what they use the internet for, whether they still depend on a home phone, whether they qualify for a social tariff and how much help they want with setup.",
    sections: [
      {
        heading: "Do not overbuy speed",
        body:
          "Email, web browsing, video calls, online shopping and one or two streaming services do not require gigabit broadband. A moderate-speed connection can be entirely suitable for a one- or two-person household. Higher speeds become more useful when many devices stream at once, large files are downloaded frequently or several people work and study online together.",
      },
      {
        heading: "Check social-tariff eligibility first",
        body:
          "Ofcom says social tariffs are lower-cost broadband and phone packages for people receiving certain benefits, including Pension Credit at major providers. Eligibility, provider availability and product terms vary, so customers on Pension Credit or other qualifying benefits should check Ofcom's current list before committing to a standard package.",
      },
      {
        heading: "Consider the home phone at the same time",
        body:
          "For an older customer who still uses a landline, broadband and home phone should be planned together. The old analogue network is due to retire, so ask how the digital phone connects, whether the existing number can be kept and what happens during a power cut.",
      },
      {
        heading: "Simple setup can be more valuable than extra features",
        body:
          "A router with clear labels, a short printed setup guide and one support route can be more useful than an app full of advanced controls. If a family member helps with technology, agree what they can do while keeping passwords and financial information private.",
      },
      {
        heading: "Compare the full contract, not only the first monthly price",
        body:
          "Look at the minimum term, notice period, setup cost, equipment charges, what happens at the end of the term and whether the price can change. Flexible monthly options can suit people who value the ability to change, while a longer fixed term can suit customers who prefer price certainty. Read the actual Contract Summary before ordering.",
      },
      {
        heading: "Tell the provider about accessibility or vulnerability needs",
        body:
          "Providers can only arrange appropriate support when they know it is needed. If hearing, vision, mobility, health, age, bereavement, financial difficulty or another circumstance affects how the service should be communicated or supported, ask what accessibility and vulnerable-customer options are available.",
      },
    ],
    faqs: [
      { question: "Is there special broadband for pensioners?", answer: "Some providers offer social tariffs to eligible customers on benefits such as Pension Credit. Otherwise, pensioners can choose from normal broadband products based on speed, price, support and contract needs." },
      { question: "How much broadband speed does a pensioner need?", answer: "There is no age-based speed requirement. Light browsing, email, video calls and streaming can work well on moderate speeds; household size and usage matter more than age." },
      { question: "Can Pension Credit help with broadband costs?", answer: "Ofcom says major social-tariff providers include Pension Credit among qualifying benefits, although exact eligibility and product availability must be checked with the provider." },
      { question: "Can I keep a home phone with broadband?", answer: "Yes, digital home-phone services can be supplied with broadband. Number transfer and equipment compatibility should be confirmed for the specific order." },
    ],
    related: [BROADBAND, CHECK, { label: "Social tariffs and Pension Credit", to: "/learn/broadband-social-tariffs-pension-credit" }, { label: "Help a parent with the landline switch", to: "/learn/help-parents-landline-switch" }],
    keywords:
      "broadband for pensioners, broadband for elderly UK, broadband deals for pensioners, internet for older people, broadband and phone for pensioners, simple broadband elderly",
    authorName: AUTHOR,
    reviewedBy: REVIEWER,
    datePublished: DATE,
    dateModified: DATE,
    sources: [
      { label: "Ofcom: social tariffs", url: OFCOM_SOCIAL },
      { label: "Ofcom: money-saving tips for broadband and phone", url: OFCOM_MONEY },
      { label: "Ofcom: digital landline migration", url: OFCOM_DIGITAL },
    ],
  },
  {
    slug: "broadband-social-tariffs-pension-credit",
    category: "broadband",
    title: "Broadband Social Tariffs & Pension Credit: UK Guide | OCCTA",
    metaDescription:
      "On Pension Credit or another qualifying benefit? How UK broadband social tariffs work, who is eligible and what to compare before you switch.",
    h1: "Broadband social tariffs and Pension Credit: what to check",
    shortAnswer:
      "Social tariffs are lower-cost broadband or phone packages for eligible households receiving certain benefits. Ofcom says major providers include Pension Credit, and current social tariffs generally have low prices, small setup costs and no exit fee, but the exact provider and eligibility rules must be checked.",
    intro:
      "A social tariff can be a much better starting point than searching only for the cheapest advertised broadband deal. This is particularly relevant to households receiving Pension Credit, Universal Credit and certain other benefits.",
    sections: [
      {
        heading: "What is a broadband social tariff?",
        body:
          "A social tariff is a discounted broadband or phone package offered to customers who meet benefit-based eligibility rules. It is delivered like a normal broadband service but priced and structured to support lower-income households. Providers may call these products essential, basic or social broadband.",
      },
      {
        heading: "Pension Credit is commonly included",
        body:
          "Ofcom's current guidance says all major social-tariff providers include people receiving Pension Credit, alongside benefits such as Universal Credit, Employment and Support Allowance, Jobseeker's Allowance and Income Support. Some providers include additional benefits, so check the current criteria rather than assuming.",
      },
      {
        heading: "What do social tariffs normally include?",
        body:
          "Ofcom says current social-tariff prices generally range from £10 to £24, most offer speeds above 30Mbit/s, setup costs are usually very small, prices do not rise mid-contract and there is no fee to leave. Those are market-wide observations, not OCCTA product claims; always check the current provider's written terms.",
      },
      {
        heading: "Check your current provider before switching",
        body:
          "If your existing provider offers a suitable social tariff, ask whether you can move to it directly. Ofcom says customers can generally switch to their provider's social tariff without charge. If your provider does not offer one, compare eligible tariffs from other providers and review any implications of leaving the current contract.",
      },
      {
        heading: "A standard broadband deal can still be worth comparing",
        body:
          "Not every eligible household will find the same provider or technology available at its address. Compare the social tariff against standard products on total monthly cost, speed, support, home-phone needs and contract flexibility. Do not assume a higher headline speed is automatically better value for the household.",
      },
      {
        heading: "Keep eligibility documents private",
        body:
          "Use the provider's approved eligibility process and do not post benefit letters, National Insurance numbers, bank details or passwords into an ordinary support chat. If documentation is required, use the provider's secure upload or verification route.",
      },
    ],
    faqs: [
      { question: "Can I get cheaper broadband on Pension Credit?", answer: "Potentially. Ofcom says major social-tariff providers include Pension Credit among qualifying benefits. Check the current tariff list and the provider's eligibility process." },
      { question: "How much do social tariffs cost?", answer: "Ofcom's June 2026 guidance says current social tariffs range from about £10 to £24 per month, although individual products can change." },
      { question: "Can a social tariff price rise mid-contract?", answer: "Ofcom says social-tariff customers should not pay more than the price agreed at the start of the contract." },
      { question: "Is there an exit fee on a social tariff?", answer: "Ofcom says current social tariffs do not charge a fee to leave early, but always read the provider's current terms before ordering." },
    ],
    related: [{ label: "Broadband for pensioners", to: "/learn/broadband-for-pensioners-uk" }, BROADBAND, CHECK, SWITCH],
    keywords:
      "broadband social tariff, Pension Credit broadband, cheap broadband Pension Credit, social tariff broadband UK, broadband benefits discount, essential broadband tariff",
    authorName: AUTHOR,
    reviewedBy: REVIEWER,
    datePublished: DATE,
    dateModified: DATE,
    sources: [
      { label: "Ofcom: social tariffs — cheaper broadband and phone packages", url: OFCOM_SOCIAL },
      { label: "Ofcom: money-saving tips", url: OFCOM_MONEY },
    ],
  },
  {
    slug: "one-touch-switch-broadband-guide",
    category: "switching",
    title: "One Touch Switch Broadband Guide UK 2026 | OCCTA",
    metaDescription:
      "Switching broadband? Learn how One Touch Switch works, what your old provider sends you, how to protect your landline number and what to check before moving.",
    h1: "One Touch Switch: how switching broadband now works",
    shortAnswer:
      "For eligible residential broadband and landline switches, you normally contact the new provider and they arrange the switch. Your current provider then sends important information such as contract implications, while the providers coordinate the transfer.",
    intro:
      "Switching broadband used to mean working out which provider to cancel first. One Touch Switch is designed to remove much of that friction. It is especially useful now that customers may be moving between different fixed networks as well as between providers on the same network.",
    sections: [
      {
        heading: "Start with the new provider",
        body:
          "Ofcom's guidance says you contact the provider you want to move to and give the details needed to identify the existing service. The new provider starts the switching process rather than asking you to coordinate two separate cancellations yourself.",
      },
      {
        heading: "Your current provider sends switching information",
        body:
          "The existing provider should send information that helps you understand the consequences of leaving, including relevant early termination charges and the effect on other services. Read that message before the switch completes so there are no surprises around bundled products or contract commitments.",
      },
      {
        heading: "Check your minimum term",
        body:
          "One Touch Switch makes the process easier but does not erase an existing minimum term. If you are still in contract, early termination charges may apply. If you are out of contract, switching can be a useful opportunity to compare current prices and technology.",
      },
      {
        heading: "Tell the new provider if you want to keep a landline number",
        body:
          "If the order includes a home-phone service and keeping the number matters, say so before the switch is submitted. Do not separately cancel the old phone line while number retention is being arranged.",
      },
      {
        heading: "Compare technology as well as provider name",
        body:
          "A switch can also change the underlying connection, for example from copper-based broadband to full fibre. That may involve an engineer appointment, a new router or an ONT installation. The address check should confirm what technology is actually available before you choose the plan.",
      },
      {
        heading: "Keep the switch confirmation until service is tested",
        body:
          "Save the order reference, proposed switch date and any notice from the old provider. When the new service goes live, test internet access, any digital home phone and number transfer. If something is missing, having the switch references available makes support much easier.",
      },
    ],
    faqs: [
      { question: "Do I need to cancel my old broadband provider?", answer: "For an eligible One Touch Switch, you normally contact the new provider and the providers coordinate the switch. Follow the instructions for your specific order rather than cancelling separately." },
      { question: "Can I switch broadband while in contract?", answer: "You can, but early termination charges may apply. Your current provider should send information about relevant charges during the switching process." },
      { question: "Does One Touch Switch work for landlines too?", answer: "Ofcom says it applies to eligible residential broadband and landline switching." },
      { question: "How long does a broadband switch take?", answer: "Timing depends on the technology, address and whether installation work is required. Use the confirmed order date rather than assuming a universal switching time." },
    ],
    related: [SWITCH, CHECK, { label: "Keep your landline number", to: "/learn/keep-landline-number-digital-switch" }, { label: "Broadband comparison checklist", to: "/learn/broadband-comparison-checklist-uk" }],
    keywords:
      "One Touch Switch broadband, switch broadband provider UK, switching broadband 2026, change internet provider UK, broadband switch process, switch landline provider",
    authorName: AUTHOR,
    reviewedBy: REVIEWER,
    datePublished: DATE,
    dateModified: DATE,
    sources: [
      { label: "Ofcom: switching broadband provider", url: OFCOM_SWITCH },
      { label: "Ofcom: switching landline provider", url: OFCOM_LANDLINE_SWITCH },
    ],
  },
  {
    slug: "broadband-deals-uk-how-to-compare",
    category: "broadband",
    title: "Broadband Deals UK: How to Find Real Value in 2026 | OCCTA",
    metaDescription:
      "Comparing broadband deals in the UK? Look beyond the headline price. Check total cost, speed, setup, router, contract term, price changes and switching terms.",
    h1: "Broadband deals UK: how to compare the deal, not just the advert",
    shortAnswer:
      "A good broadband deal combines the right speed, a fair total cost and terms that fit your household. Compare the monthly price, minimum term, setup and router costs, future price changes, estimated speeds and exit conditions before deciding.",
    intro:
      "'Broadband deals' is one of the UK's biggest telecom shopping searches, but the cheapest-looking advert is not always the cheapest service over the time you use it. A simple like-for-like comparison prevents promotional pricing, unnecessary speed and setup costs from distorting the decision.",
    sections: [
      {
        heading: "Start with the address, not the national advert",
        body:
          "Broadband availability is property-specific. Full fibre may be available at one address and not another nearby. Run an address check first so that every price you compare relates to technology that can actually be ordered at the property.",
      },
      {
        heading: "Choose enough speed without paying for a number you will not use",
        body:
          "Streaming, working from home, gaming and large households create different requirements. Compare estimated download and upload performance for the address. A higher headline speed can be valuable, but only when the household has devices and usage that benefit from it.",
      },
      {
        heading: "Calculate the real first-year or minimum-term cost",
        body:
          "Add the monthly charges, setup, activation, router or delivery costs and any known price changes over the minimum term. Subtract genuine account credits only when the terms are clear. This gives a much better comparison than sorting providers by the first number in the advert.",
      },
      {
        heading: "Compare contract flexibility",
        body:
          "A longer minimum term can offer price certainty and value for households expecting to stay. A rolling or shorter arrangement can be worth more to renters, students or people likely to move. Check the notice period and early termination rules before ordering.",
      },
      {
        heading: "Check what happens when the deal ends",
        body:
          "Providers must give end-of-contract information to relevant customers, but you should still note the minimum-term end date yourself. Ask what price applies afterwards and whether you need to take action to move to a new deal or rolling arrangement.",
      },
      {
        heading: "Use support and setup as tie-breakers",
        body:
          "If two deals are close on cost and speed, compare how installation is handled, whether you can use your own router, how faults are reported and how easy it is to reach support. A saving is less valuable if the chosen service does not fit how the household actually uses broadband.",
      },
    ],
    faqs: [
      { question: "What should I compare when looking at broadband deals?", answer: "Compare address availability, estimated speed, monthly price, minimum term, setup/router charges, known price changes, notice and exit terms, plus the support and installation arrangements." },
      { question: "Is the cheapest broadband deal always best?", answer: "No. A lower headline price can be offset by setup costs, price changes, a longer contract or a speed that does not suit the household." },
      { question: "Should I choose full fibre if it is available?", answer: "Full fibre can offer higher speeds and remove the copper section of older FTTC connections, but choose the speed tier and price that fit your needs." },
      { question: "How do I check OCCTA broadband at my address?", answer: "Use the OCCTA address checker and select the exact property. The result confirms the available technology, estimated speed and order-specific pricing." },
    ],
    related: [CHECK, BROADBAND, { label: "Fibre broadband deals guide", to: "/learn/fibre-broadband-deals-uk" }, { label: "Broadband comparison checklist", to: "/learn/broadband-comparison-checklist-uk" }],
    keywords:
      "broadband deals, broadband deals UK, best broadband deals, cheap broadband deals, internet deals UK, broadband offers, broadband deals by postcode",
    authorName: AUTHOR,
    reviewedBy: REVIEWER,
    datePublished: DATE,
    dateModified: DATE,
    sources: [
      { label: "Ofcom: checklist for a new broadband contract", url: OFCOM_CONTRACT },
      { label: "Ofcom: money-saving tips", url: OFCOM_MONEY },
      { label: "Ofcom: switching broadband provider", url: OFCOM_SWITCH },
    ],
  },
  {
    slug: "fibre-broadband-deals-uk",
    category: "broadband",
    title: "Fibre Broadband Deals UK: FTTP vs FTTC Before You Buy | OCCTA",
    metaDescription:
      "Compare fibre broadband deals properly. Understand full fibre FTTP, FTTC/SOGEA, speed tiers, installation, router costs and contract terms before ordering.",
    h1: "Fibre broadband deals: compare the technology before the price",
    shortAnswer:
      "Before comparing fibre broadband deals, check whether the address can receive full-fibre FTTP or a copper-based fibre product such as FTTC/SOGEA. Then compare estimated speed, upload performance, installation, equipment and the total contract cost.",
    intro:
      "The word 'fibre' can describe very different fixed-broadband technologies. Two deals can both be advertised as fibre while one runs fibre all the way into the property and the other still uses copper for the final section. That difference is worth understanding before you compare price.",
    sections: [
      {
        heading: "FTTP means fibre reaches the premises",
        body:
          "Full Fibre or FTTP runs optical fibre into the property and terminates on an optical network terminal. It can support much higher speed tiers than traditional copper-based access and is the long-term direction of the UK fixed network.",
      },
      {
        heading: "FTTC and SOGEA still use copper for the final section",
        body:
          "Fibre-to-the-cabinet products run fibre to a street cabinet and use the existing copper pair between the cabinet and home. SOGEA provides broadband over similar access without a traditional analogue phone service. Estimated speed can vary with line length and condition.",
      },
      {
        heading: "Compare upload speed as well as download",
        body:
          "Large cloud backups, video calls, creators and people moving big files can benefit from stronger upload performance. Do not assume two packages with similar download speeds have the same upload characteristics; compare the address-specific estimate where provided.",
      },
      {
        heading: "Check whether installation is required",
        body:
          "A property that has never had full fibre may need an engineer to bring fibre to the premises and install an ONT. Ask what work is expected, whether someone must be home, where equipment will be located and whether any setup charge applies to the specific order.",
      },
      {
        heading: "Do not compare fibre deals on speed alone",
        body:
          "A 1Gbps package is not automatically better value than 300Mbps if the household does not need the extra capacity. Compare the monthly price, contract length, router, setup, price changes and support alongside the speed tier.",
      },
      {
        heading: "Use the exact address to finish the comparison",
        body:
          "National coverage maps are useful for research, but an order is based on the exact property. Run the OCCTA address check to see which technologies and speed bands are available before deciding whether an advertised fibre deal is relevant to you.",
      },
    ],
    faqs: [
      { question: "What is the difference between FTTP and FTTC?", answer: "FTTP runs fibre to the property. FTTC runs fibre to a street cabinet and uses copper for the final section to the premises." },
      { question: "Is full fibre always more expensive?", answer: "Not necessarily. Pricing varies by provider, speed tier and promotion. Compare the full cost and the speed you actually need." },
      { question: "Do I need an engineer for full fibre?", answer: "Possibly. If the property does not already have a suitable fibre connection and ONT, installation work may be required." },
      { question: "How do I compare fibre broadband at my postcode?", answer: "Use an address checker and select the exact property. Postcodes can contain premises with different availability or installation status." },
    ],
    related: [CHECK, BROADBAND, { label: "What is FTTP?", to: "/learn/what-is-fttp" }, { label: "Broadband deals comparison", to: "/learn/broadband-deals-uk-how-to-compare" }],
    keywords:
      "fibre broadband deals, best fibre broadband deals, compare fibre broadband, full fibre broadband deals UK, FTTP deals, cheap fibre broadband",
    authorName: AUTHOR,
    reviewedBy: REVIEWER,
    datePublished: DATE,
    dateModified: DATE,
    sources: [
      { label: "Ofcom: broadband speeds code and information", url: OFCOM_SPEEDS },
      { label: "Ofcom: checklist for a new broadband contract", url: OFCOM_CONTRACT },
      { label: "Openreach: digital and full-fibre network information", url: OPENREACH_DIGITAL },
    ],
  },
  {
    slug: "broadband-comparison-checklist-uk",
    category: "broadband",
    title: "Broadband Comparison UK: 10-Point Checklist Before Switching | OCCTA",
    metaDescription:
      "Use this UK broadband comparison checklist to compare speed, total cost, setup, router, contract term, price changes, phone service, support and switching.",
    h1: "Broadband comparison checklist: 10 things to compare before you switch",
    shortAnswer:
      "Compare broadband on the exact address, estimated download and upload speed, total cost, contract length, price changes, setup and router charges, home-phone needs, installation, support and exit terms. That makes very different offers genuinely comparable.",
    intro:
      "Broadband comparison pages make it easy to sort by price or Mbps. The hard part is noticing what sits behind those numbers. Use this ten-point checklist before committing to a new provider or renewing an existing contract.",
    sections: [
      {
        heading: "1–2. Address availability and technology",
        body:
          "First confirm the exact property. Second identify the access technology: full fibre, copper-based fibre or another network. An attractive national deal is irrelevant if the property cannot receive it, and technology can affect installation as well as speed.",
      },
      {
        heading: "3–4. Download and upload estimates",
        body:
          "Check the expected download speed for everyday use and the upload estimate for video calls, cloud storage and sending large files. Use the provider's address-specific information rather than assuming the package headline is a guaranteed speed at every home.",
      },
      {
        heading: "5–6. Monthly price and total contract cost",
        body:
          "Write down the starting monthly charge and any known change during the minimum term. Then add setup, activation, router and delivery charges. Looking at the total cost over the period you expect to stay exposes differences that a headline monthly figure can hide.",
      },
      {
        heading: "7. Contract length and exit terms",
        body:
          "A fixed minimum term and a rolling monthly option solve different problems. Compare the notice period, early termination rules and what happens if you move home. Do not buy flexibility you do not need, but do not give it up without understanding the trade-off.",
      },
      {
        heading: "8–9. Installation, router and home phone",
        body:
          "Ask whether an engineer visit is needed, which router is supplied, whether you may use your own equipment and what a digital home-phone service adds. If keeping a landline number matters, confirm number transfer before the order is submitted.",
      },
      {
        heading: "10. Support when something goes wrong",
        body:
          "Find out how faults are reported, which support channels exist and where service-status information is published. You are buying an ongoing service, not only a speed figure. A provider that communicates clearly during installation and faults can be worth more than a small headline saving.",
      },
    ],
    faqs: [
      { question: "What is the best way to compare broadband providers?", answer: "Use the same address and speed requirement, then compare total cost, term, setup, equipment, price changes, home-phone needs, installation and support." },
      { question: "Should I compare broadband by average speed?", answer: "Use speed as one factor, but also check the provider's address-specific estimate and upload performance where available." },
      { question: "How do I compare a rolling plan with a 24-month contract?", answer: "Compare total cost and the value of flexibility. A longer term may suit a stable household; a rolling option may suit someone likely to move or change service." },
      { question: "Can I keep my phone number when I switch broadband?", answer: "If a landline service is included, number transfer is often possible but must be confirmed for the specific order." },
    ],
    related: [CHECK, { label: "Broadband deals UK", to: "/learn/broadband-deals-uk-how-to-compare" }, { label: "Fibre broadband deals", to: "/learn/fibre-broadband-deals-uk" }, SWITCH],
    keywords:
      "broadband comparison, compare broadband UK, broadband comparison checklist, compare internet providers, best broadband provider comparison, compare fibre broadband",
    authorName: AUTHOR,
    reviewedBy: REVIEWER,
    datePublished: DATE,
    dateModified: DATE,
    sources: [
      { label: "Ofcom: new phone or broadband contract checklist", url: OFCOM_CONTRACT },
      { label: "Ofcom: switching broadband provider", url: OFCOM_SWITCH },
      { label: "Ofcom: broadband speed information", url: OFCOM_SPEEDS },
    ],
  },
  {
    slug: "broadband-speed-test-uk",
    category: "broadband",
    title: "Broadband Speed Test UK: How to Test Properly & Read Results | OCCTA",
    metaDescription:
      "Running a broadband speed test? Learn how to test by Ethernet and Wi-Fi, understand download, upload and ping, and work out whether the issue is Wi-Fi or the line.",
    h1: "Broadband speed test: how to test properly and understand the result",
    shortAnswer:
      "For the clearest broadband test, connect one capable device to the router by Ethernet, pause large downloads and tests on other devices, then record download, upload and latency. Compare that with a Wi-Fi test to see whether the bottleneck is the broadband line or the wireless network.",
    intro:
      "'Broadband speed test' is one of the UK's most searched broadband phrases because speed problems often trigger the decision to switch. The result is useful only when the test conditions are understood. A poor Wi-Fi result in a distant bedroom is not the same thing as a slow broadband line.",
    sections: [
      {
        heading: "Test by Ethernet first where possible",
        body:
          "Connect a laptop or desktop directly to the router with a suitable Ethernet cable. Turn off VPNs and pause large downloads, cloud backups and game updates. This removes most Wi-Fi variables and gives a better view of what reaches the router.",
      },
      {
        heading: "Then run a Wi-Fi test in the room where you actually use it",
        body:
          "A second test over Wi-Fi shows the real in-home experience. If Ethernet is healthy but Wi-Fi is much slower, focus on router placement, distance, walls, interference, device capability or mesh coverage rather than immediately changing broadband provider.",
      },
      {
        heading: "Download speed",
        body:
          "Download speed affects receiving data: web pages, streaming, software downloads and much of everyday internet use. It is normally shown in megabits per second. Compare the result with your service estimate, but remember that the device, test server and home network can influence measurements.",
      },
      {
        heading: "Upload speed",
        body:
          "Upload speed matters for sending large files, cloud backup, video meetings, security-camera uploads and content creation. A household can have a strong download result but still notice problems in upload-heavy work, so record both figures.",
      },
      {
        heading: "Ping or latency",
        body:
          "Latency is the time data takes to travel to a destination and back. It matters for gaming, voice calls and other real-time applications. A very high-latency connection can feel slow even when the headline download rate is adequate.",
      },
      {
        heading: "When a speed test should lead to an availability check",
        body:
          "If repeated wired tests remain poor and the current service is an older copper-based connection, check whether full fibre is now available at the address. Do not assume you need the maximum speed tier; compare the available technology and choose a plan that fits the household.",
      },
    ],
    faqs: [
      { question: "What is the most accurate way to test broadband speed?", answer: "Use a capable device connected by Ethernet, pause other heavy traffic, avoid VPNs and run more than one test at different times." },
      { question: "Why is Wi-Fi slower than my broadband speed?", answer: "Wi-Fi is affected by walls, distance, interference, router capability and the receiving device. A wired test helps separate the broadband line from the home wireless network." },
      { question: "What do download, upload and ping mean?", answer: "Download is data coming to you, upload is data you send, and ping or latency is the round-trip response time. All three can affect how the connection feels." },
      { question: "Should I switch provider after one slow speed test?", answer: "No. Repeat a wired test first and troubleshoot the home network. If the line remains below expectations, report the issue and check what newer broadband technology is available at the address." },
    ],
    related: [{ label: "Slow broadband fixes", to: "/learn/slow-broadband-fixes" }, { label: "Wi-Fi vs broadband", to: "/learn/wifi-vs-broadband" }, CHECK, { label: "Broadband comparison checklist", to: "/learn/broadband-comparison-checklist-uk" }],
    keywords:
      "broadband speed test, internet speed test UK, wifi speed test, test broadband speed, broadband speed checker, download upload ping explained",
    authorName: AUTHOR,
    reviewedBy: REVIEWER,
    datePublished: DATE,
    dateModified: DATE,
    sources: [
      { label: "Ofcom: broadband speeds information and code of practice", url: OFCOM_SPEEDS },
      { label: "Ofcom: checklist for a new broadband contract", url: OFCOM_CONTRACT },
    ],
  },
];

export function getSeoGrowthArticleBySlug(slug: string): SeoArticle | undefined {
  return seoGrowthArticles.find((article) => article.slug === slug);
}
