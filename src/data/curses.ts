export interface Curse {
  text: string
  severity: string
  duration: string
  department: string
}

export const curses: Curse[] = [
  // ── Everyday frustrations ───────────────────────────────────
  {
    text: "Their phone charger will only work at one specific angle. That angle will change weekly.",
    severity: "Persistent",
    duration: "Until further notice",
    department: "Bureau of Domestic Electronics",
  },
  {
    text: "Every pen they pick up will be almost out of ink. Just enough to start writing, never enough to finish.",
    severity: "Moderate",
    duration: "Indefinite",
    department: "Office of Writing Implements",
  },
  {
    text: "They will always pick the slowest checkout line. Always. Even the self-checkout.",
    severity: "Chronic",
    duration: "Lifetime",
    department: "Division of Retail Experiences",
  },
  {
    text: "Their earbuds will tangle themselves in their pocket. Even the wireless ones.",
    severity: "Unexplainable",
    duration: "Permanent",
    department: "Bureau of Domestic Electronics",
  },
  {
    text: "Every fitted sheet they fold will immediately unfold. Every time. Without exception.",
    severity: "Inevitable",
    duration: "Permanent",
    department: "Department of Household Textiles",
  },
  {
    text: "Their toast will always land butter-side down. Even when they try the clever flip trick.",
    severity: "Gravitational",
    duration: "Until the laws of physics change",
    department: "Bureau of Breakfast Incidents",
  },
  {
    text: "Their WiFi will disconnect at the most important moment. Loading screens will haunt them.",
    severity: "Critical (but not enough to call IT)",
    duration: "Intermittent",
    department: "Office of Connectivity Disruption",
  },
  {
    text: "The USB will never go in on the first try. Or the second. The third attempt will feel like a miracle.",
    severity: "Dimensional",
    duration: "Ongoing",
    department: "Bureau of Domestic Electronics",
  },
  {
    text: "Their tea will always be slightly too hot, then suddenly ice cold. The perfect temperature window is exactly 4 seconds.",
    severity: "Thermal",
    duration: "Per cup",
    department: "Office of Beverage Temperature",
  },
  {
    text: "They will forget why they walked into every room. Upon returning to the original room, they will remember, then forget again en route.",
    severity: "Neurological (mild)",
    duration: "Recurring",
    department: "Division of Memory Displacement",
  },

  // ── Social inconveniences ───────────────────────────────────
  {
    text: "They will wave back at someone who wasn't waving at them. Minimum twice per week.",
    severity: "Social",
    duration: "Permanent",
    department: "Bureau of Public Embarrassment",
  },
  {
    text: "They will always push doors that say pull. They will read the sign, process it, and push anyway.",
    severity: "Reflexive",
    duration: "Lifetime",
    department: "Division of Spatial Awareness",
  },
  {
    text: "Every umbrella they own will break on the first genuinely windy day. Light drizzle? Perfect. Hurricane? Inverted.",
    severity: "Meteorological",
    duration: "Per umbrella",
    department: "Office of Weather-Adjacent Equipment",
  },
  {
    text: "Their neighbours will begin mowing the lawn at 8am on Saturday. Every Saturday. In winter too, somehow.",
    severity: "Acoustic",
    duration: "Weekly",
    department: "Bureau of Neighbourhood Relations",
  },
  {
    text: "They will always be the one who has to ask for the bill. Every dinner. Every time. Even at their own birthday.",
    severity: "Social",
    duration: "Permanent",
    department: "Division of Dining Injustice",
  },
  {
    text: "Their phone will autocorrect the right word to the wrong one at the worst possible moment in the most important text.",
    severity: "Linguistic",
    duration: "Per message (minimum)",
    department: "Office of Digital Communication",
  },
  {
    text: "People will always ask 'are you OK? You look tired' when they feel perfectly fine. Exclusively on good days.",
    severity: "Psychological",
    duration: "Ongoing",
    department: "Bureau of Unsolicited Observations",
  },
  {
    text: "They will sneeze exactly three times. Never two. Never four. Three. Every single time.",
    severity: "Biological",
    duration: "Permanent",
    department: "Division of Involuntary Responses",
  },
  {
    text: "They will always say 'you too' when the waiter says 'enjoy your meal.' Every time. They will replay it for hours.",
    severity: "Social (self-inflicted)",
    duration: "Per meal",
    department: "Bureau of Public Embarrassment",
  },
  {
    text: "One shoe will always come untied exactly 200 metres into any walk. Only one shoe. Always the same one.",
    severity: "Pedestrian",
    duration: "Per walk",
    department: "Office of Footwear Reliability",
  },

  // ── Tech frustrations ───────────────────────────────────────
  {
    text: "Their CAPTCHA will always require 'one more' verification. The traffic lights will multiply.",
    severity: "Digital",
    duration: "Per session",
    department: "Bureau of Robot Suspicion",
  },
  {
    text: "Their show will buffer for exactly 3 seconds at every plot twist. Just long enough to kill the tension.",
    severity: "Dramatic",
    duration: "Per episode",
    department: "Office of Streaming Disruption",
  },
  {
    text: "Every software update will require a restart at the worst possible time. The update will take 47 minutes.",
    severity: "Productivity-destroying",
    duration: "Per update cycle",
    department: "Division of Mandatory Reboots",
  },
  {
    text: "Their phone will die at 12%. The remaining 12% was always a lie.",
    severity: "Electrical",
    duration: "Per charge",
    department: "Bureau of Battery Deception",
  },
  {
    text: "Their Bluetooth will always connect to the wrong device. The kitchen speaker. Their partner's car. A stranger's headphones.",
    severity: "Wireless",
    duration: "Per pairing attempt",
    department: "Office of Connectivity Disruption",
  },
  {
    text: "Every website they visit will ask them to accept cookies. Even the ones they've already accepted. Especially those.",
    severity: "GDPR-adjacent",
    duration: "Until the internet improves (so, permanent)",
    department: "Bureau of Digital Consent Fatigue",
  },
  {
    text: "Their phone's facial recognition will fail exclusively when they're in a rush. It will work perfectly when they're just checking the time.",
    severity: "Biometric",
    duration: "Situational",
    department: "Division of Authentication Timing",
  },
  {
    text: "Autocomplete will suggest the wrong email address on every important form. Always their old email. Always.",
    severity: "Digital",
    duration: "Permanent",
    department: "Office of Autofill Sabotage",
  },

  // ── Existential mild inconveniences ─────────────────────────
  {
    text: "Every time they think of the perfect comeback, it will be exactly three days too late. The shower will be involved.",
    severity: "Temporal",
    duration: "72 hours (delayed)",
    department: "Bureau of Retrospective Wit",
  },
  {
    text: "They will lie awake at 2am remembering that one embarrassing thing from 2014. It wasn't even that bad. It will feel catastrophic.",
    severity: "Nocturnal",
    duration: "3am — 4am (nightly)",
    department: "Division of Midnight Regret",
  },
  {
    text: "They will arrive at the bus stop exactly 45 seconds after the bus leaves. They will see it pulling away. It will not stop.",
    severity: "Transit",
    duration: "Per commute",
    department: "Office of Public Transport Timing",
  },
  {
    text: "Their sock will slowly slide down inside their shoe. Only one sock. The other will behave perfectly.",
    severity: "Textile",
    duration: "Per wearing",
    department: "Department of Household Textiles",
  },
  {
    text: "They will never be 100% sure they locked the front door. They did. But they'll never feel it.",
    severity: "Existential",
    duration: "Permanent",
    department: "Bureau of Domestic Uncertainty",
  },
  {
    text: "The song stuck in their head will always be one they don't like. It will be the chorus. On loop. For days.",
    severity: "Musical",
    duration: "3-5 business days per earworm",
    department: "Division of Involuntary Soundtracks",
  },
  {
    text: "They will always notice the typo in an email exactly 0.3 seconds after pressing send.",
    severity: "Linguistic",
    duration: "Per email (irreversible)",
    department: "Office of Post-Send Clarity",
  },
  {
    text: "Every time they start a story in a group, someone will interrupt halfway through. They will never get to finish it.",
    severity: "Social",
    duration: "Per anecdote",
    department: "Bureau of Conversational Injustice",
  },

  // ── Food & drink ────────────────────────────────────────────
  {
    text: "They will bite the inside of their cheek while eating. The same spot. It will almost heal before they bite it again.",
    severity: "Oral",
    duration: "Cyclical",
    department: "Division of Dining Injuries",
  },
  {
    text: "The avocado will be too hard on Monday and too brown on Tuesday. The 15-minute window of perfection will be at 3am Wednesday.",
    severity: "Agricultural",
    duration: "Per avocado",
    department: "Bureau of Fruit Timing",
  },
  {
    text: "Every bag of crisps they open will open too far, launching several crisps onto the floor. The best ones.",
    severity: "Snack-related",
    duration: "Per bag",
    department: "Office of Packaging Betrayal",
  },
  {
    text: "The straw will always miss their mouth on the first sip. They will look down. They will feel watched.",
    severity: "Hydration-adjacent",
    duration: "Per beverage",
    department: "Bureau of Public Drinking",
  },
  {
    text: "Their sandwich will structurally fail from the opposite end to where they're eating. Ingredients will escape. Dignity will not return.",
    severity: "Structural",
    duration: "Per sandwich",
    department: "Division of Lunch Integrity",
  },

  // ── Transport ───────────────────────────────────────────────
  {
    text: "They will always park next to the one car in the car park that parks diagonally. The other 400 spaces will be empty.",
    severity: "Spatial",
    duration: "Per outing",
    department: "Office of Parking Injustice",
  },
  {
    text: "Every traffic light will turn red as they approach. The green wave will be reserved for the car that just overtook them.",
    severity: "Chromatic",
    duration: "Per journey",
    department: "Bureau of Traffic Choreography",
  },
  {
    text: "They will always be behind someone walking slightly too slowly to overtake but slightly too fast to justify frustration.",
    severity: "Pedestrian",
    duration: "Per pavement interaction",
    department: "Division of Walking Speed Regulation",
  },
  {
    text: "The petrol pump will click off at £49.99. Topping up to £50.00 will result in £50.03. There is no justice.",
    severity: "Financial (micro)",
    duration: "Per refuel",
    department: "Office of Pump Precision",
  },

  // ── Sleep & morning ─────────────────────────────────────────
  {
    text: "They will wake up 5 minutes before their alarm. Every day. Just enough to not fall back asleep. Not enough to feel rested.",
    severity: "Circadian",
    duration: "Daily",
    department: "Bureau of Pre-Alarm Disruption",
  },
  {
    text: "The cold side of the pillow will last exactly 8 seconds. They will flip it again. 8 seconds. Flip. 8 seconds.",
    severity: "Thermal",
    duration: "Nightly",
    department: "Division of Pillow Temperature",
  },
  {
    text: "They will always remember something they forgot to do the moment they get into bed. It will require getting up.",
    severity: "Nocturnal",
    duration: "Per evening",
    department: "Bureau of Bedtime Recollections",
  },
  {
    text: "Their duvet will slowly migrate to one side of the bed overnight. By morning, they will be covered by a thin strip. The wall will be fully insulated.",
    severity: "Textile",
    duration: "Nightly",
    department: "Department of Household Textiles",
  },

  // ── Weather & clothing ──────────────────────────────────────
  {
    text: "They will always dress for the wrong weather. Coat? Heatwave. T-shirt? Hailstorm. The forecast will have been accurate.",
    severity: "Sartorial",
    duration: "Per outing",
    department: "Office of Wardrobe Miscalculation",
  },
  {
    text: "A single raindrop will land directly in their eye at the start of every journey. Just one. Perfectly aimed.",
    severity: "Meteorological",
    duration: "Per outdoor excursion",
    department: "Bureau of Precision Precipitation",
  },
  {
    text: "Static electricity will find them. Every door handle. Every car door. Every handshake with someone important.",
    severity: "Electrical",
    duration: "Seasonal (but also summer, somehow)",
    department: "Division of Static Accumulation",
  },

  // ── Shopping & commerce ─────────────────────────────────────
  {
    text: "The item they want will be available in every size except theirs. The size above and below will be fully stocked.",
    severity: "Retail",
    duration: "Per shopping trip",
    department: "Office of Inventory Coincidence",
  },
  {
    text: "They will always find a better deal on the thing they just bought. Always. Usually the next day. Usually 40% off.",
    severity: "Financial",
    duration: "24-48 hours post-purchase",
    department: "Bureau of Buyer's Remorse Scheduling",
  },
  {
    text: "The shopping bag will always rip at the bottom. The eggs will be inside. The milk will not help.",
    severity: "Structural",
    duration: "Per shop",
    department: "Division of Bag Integrity",
  },

  // ── Bonus absurdist tier ────────────────────────────────────
  {
    text: "Every time they count something, they will lose count at the same number. That number is 7.",
    severity: "Mathematical",
    duration: "Permanent",
    department: "Bureau of Numerical Disruption",
  },
  {
    text: "Their peripheral vision will occasionally detect movement that isn't there. It will always be on the side they can't quickly turn to.",
    severity: "Perceptual",
    duration: "Random intervals",
    department: "Division of Phantom Motion",
  },
  {
    text: "They will always think today is a different day of the week. Wednesday will feel like Thursday. Thursday will feel like Monday. Monday will feel like Monday.",
    severity: "Temporal",
    duration: "Weekly (ironically)",
    department: "Bureau of Calendar Confusion",
  },
  {
    text: "Paper cuts. Not more than average. Just in the worst possible places. The webbing between the fingers. The lip.",
    severity: "Microscopic but devastating",
    duration: "Per paper interaction",
    department: "Office of Stationery Violence",
  },
  {
    text: "They will accidentally like a photo from 47 weeks deep in someone's Instagram. The unlike will not be fast enough.",
    severity: "Digital-social",
    duration: "Per scroll session",
    department: "Bureau of Accidental Engagement",
  },
]

/**
 * Deterministic hash: same name always produces the same curse.
 * This makes the app shareable — "try YOUR name."
 */
export function hashName(name: string): number {
  let hash = 0
  const normalized = name.trim().toLowerCase()
  for (let i = 0; i < normalized.length; i++) {
    const char = normalized.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return Math.abs(hash)
}

export function getCurseForName(name: string): Curse {
  const index = hashName(name) % curses.length
  return curses[index]
}

export function getReferenceNumber(name: string): string {
  const hash = hashName(name)
  const dept = hash % 999
  const case_num = (hash >> 8) % 9999
  const year = 2025
  return `DMI-${year}-${String(dept).padStart(3, "0")}-${String(case_num).padStart(4, "0")}`
}
