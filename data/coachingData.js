export const MARQUEE_ITEMS = [
  "LIFESTYLE MEDICINE",
  "NEUROPLASTIC RECOVERY",
  "PAIN NEUROSCIENCE EDUCATION",
  "Nociplastic Pain Recovery",
  "GRADED MOVEMENT EXPOSURE",
];

export const CAROUSEL_PILLARS = [
  {
    index: "01",
    title: "Pain Education\n& Neuroplasticity",
    short: "NEURAL REWIRING",
    body: "Pain is real, but it does not always mean your body is being damaged. When pain persists, the nervous system can become over-protective and keep sounding the alarm long after tissues have healed. We explain how your pain works in plain language, so you can tell hurt from harm, feel less afraid of it, and use the brain's ability to learn and adapt to build safer, calmer responses.",
    stat: "↑ Understanding, ↓ fear of pain",
    accent: "var(--color-lime)",
  },
  {
    index: "02",
    title: "Nervous System\nDown Regulation",
    short: "CALMING THE ALARM",
    body: "Living with pain can keep your body stuck in fight-or-flight: tense muscles, shallow breathing, poor sleep and a system that reacts to everything. We teach simple daily practices such as slow breathing with a longer exhale, relaxation, mindfulness and planned recovery breaks. Practised regularly, they help your body shift out of high alert and into a state where rest and movement feel easier.",
    stat: "↓ Stress reactivity",
    accent: "var(--color-violet)",
  },
  {
    index: "03",
    title: "Movement\nMapping",
    short: "ACTIVE REHABILITATION",
    body: "Avoiding movement feels protective, but over time it can lower your strength, confidence and tolerance for activity. We find your starting point, the amount you can manage on good days and bad, then map small, steady steps from there. Strength, mobility and the everyday activities you miss are reintroduced gradually, so your body relearns that movement is safe.",
    stat: "↑ Functional mobility",
    accent: "var(--color-coral)",
  },
  {
    index: "04",
    title: "Lifestyle\nOptimization",
    short: "DAILY FOUNDATIONS",
    body: "Poor sleep, ongoing stress, inactivity and an unbalanced diet can all keep pain going. Using lifestyle medicine, we look at your whole day: sleep routine, nutrition, physical activity, stress and social connection. Together we choose realistic changes that fit your life and turn them into lasting habits that support your energy, health and recovery.",
    stat: "↑ Sleep, energy & resilience",
    accent: "var(--color-lime)",
  },
  {
    index: "05",
    title: "Emotional\nImmunity",
    short: "INNER RESILIENCE",
    body: "Pain affects mood, and mood affects pain. Emotional immunity is your ability to face worry, frustration and low days without being ruled by them. We help you notice unhelpful thought spirals, respond to difficult emotions with skill and self-compassion, and make room for the people and moments that lift you. The goal is not to ignore pain, but to recover your balance faster when it shows up.",
    stat: "↑ Emotional resilience",
    accent: "var(--color-violet)",
  },
  {
    index: "06",
    title: "Flare Up\nManagement",
    short: "SETBACK PLANNING",
    body: "Flare-ups are a normal part of living with persistent pain, not a sign that you have failed. We help you spot your triggers and early warning signs, pace activity, calm your system, keep moving gently and return to your routine step by step. Afterwards we review what happened, so each flare teaches you something useful.",
    stat: "↑ Control during setbacks",
    accent: "var(--color-coral)",
  },
];

export const CHRONIC_CONDITIONS = [
  {
    title: "Chronic Low Back Pain",
    meta: "LUMBAR BRACING LOOP",
    desc: "Targeting deep mechanical muscle guarding, lumbar structural offloading, and neural map desensitization to systematically restore fluid pelvic rotation."
  },
  {
    title: "Cervicogenic Pain & Whiplash Injury",
    meta: "CRANIO-CERVICAL HYPERALGESIA",
    desc: "Resolving post-traumatic tissue vulnerabilities, tracking head-neck kinematics, and retraining neurovascular triggers to disrupt cyclic headache loops."
  },
  {
    title: "Migraine Headaches",
    meta: "NEUROVASCULAR SENSITIVITY",
    desc: "Identifying personal triggers, steadying sleep, meals, hydration and stress, and calming a sensitized nervous system to help reduce how often attacks disrupt daily life."
  },
  {
    title: "Chronic Pelvic Pain",
    meta: "VISCERAL-SOMATIC OVERDRIVE",
    desc: "Dismantling persistent pelvic floor guarding networks, downregulating lumbopelvic nerve pathways, and calming deep autonomic reactivity loops."
  },
  {
    title: "Tension Headache Syndrome",
    meta: "AUTONOMIC MYOFASCIAL LOAD",
    desc: "De-escalating continuous cranial-facial muscle tension profiles and resetting sensory filters to raise central pain thresholds."
  },
  {
    title: "Complex Regional Pain (CRPS)",
    meta: "VASOMOTOR DYSREGULATION",
    desc: "Calming hyper-reactive neuro-immune and local vascular feedbacks using non-threatening sensory retraining and explicit baseline mapping."
  }
];

export const PAIN_DECODED_PRICE = "$350";

export const PAIN_DECODED_INCLUSIONS = [
  ["2-hour assessment", "Your history, movement, sleep, stress and daily routine, one to one."],
  ["Your pain map", "One page showing what is likely keeping your pain going."],
  ["Flare-up plan", "What to do on a bad day, written down before you need it."],
  ["Personal video from Dr. Ahmed", "Your case explained in plain language, to rewatch or share."],
  ["Summary letter for your doctor", "So you don’t have to tell your whole story again."],
];

export const GUIDED_ROUTE_INCLUSIONS = [
  ["One-to-one sessions", "Private time with Dr. Ahmed to work through what matters most to you."],
  ["Direct messaging", "Ask questions and share how you are doing between sessions."],
  ["A plan that changes with you", "Movement, sleep, stress and daily habits, adjusted as you progress."],
  ["Flare-up guidance", "Help adapting your plan when your pain spikes."],
  ["Contact with your doctors", "With your permission, so everyone treating you is working together."],
];

export const OPTIONAL_EXTRAS = [
  ["Flare SOS", "A call within 24 hours and a 7-day plan to get you through a bad flare. Not for medical emergencies."],
  ["Event plan", "Prepare for a wedding, Hajj or Umrah, a long flight or your return to work."],
  ["Family session", "Help the people close to you understand your pain and support you well."],
  ["Survivors’ Circle", "A small group of 8 to 10 people, led by a doctor who has lived with chronic pain."],
];

export const CONFIG_LINKS = {

  bookingUrl: "https://calendar.app.google/5yhEMTsryFFdbggz7",
  formspreeEndpoint: process.env.NEXT_PUBLIC_FORMSPREEE_ENDPOINT,
  instagram: "https://www.instagram.com/drchahmed",
  email: "dr@chronicpainfree.com",
  phone: "+923291322225", // Updated with global country dial routing code
  siteName: "chronic pain free"
};
