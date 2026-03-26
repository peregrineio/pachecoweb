export interface PracticeAreaContent {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroSubtitle: string;
  whatIs: {
    heading: string;
    paragraphs: string[];
  };
  howWeHelp: {
    heading: string;
    points: string[];
  };
  compensation: {
    heading: string;
    items: string[];
  };
  houstonContext: {
    heading: string;
    content: string;
  };
  relatedAreas: string[];
}

export const practiceAreaContent: Record<string, PracticeAreaContent> = {
  "car-accident": {
    slug: "car-accident",
    title: "Car Accident",
    metaTitle: "Car Accident Lawyer Houston TX | Pacheco Couceiro",
    metaDescription:
      "Injured in a car accident in Houston? Our aggressive attorneys fight for maximum compensation. No win, no fee. Se habla español. Call 24/7.",
    heroSubtitle:
      "Houston's roads are dangerous. If you've been injured in a car accident, our team fights to get you the compensation you deserve.",
    whatIs: {
      heading: "Understanding Car Accident Claims in Texas",
      paragraphs: [
        "Texas is a fault-based state for car accidents, meaning the driver who caused the accident is responsible for damages. This includes medical bills, lost wages, pain and suffering, and property damage.",
        "Car accidents can range from minor fender-benders to catastrophic collisions. Common causes include distracted driving, speeding, drunk driving, and failure to yield. Regardless of the circumstances, you deserve experienced legal representation.",
        "Insurance companies often try to settle quickly and for less than you deserve. Our attorneys know their tactics and fight back to ensure you receive fair compensation.",
      ],
    },
    howWeHelp: {
      heading: "How We Fight for Car Accident Victims",
      points: [
        "Investigate the accident scene and gather evidence",
        "Work with accident reconstruction experts when needed",
        "Handle all communication with insurance companies",
        "Calculate the full value of your claim, including future damages",
        "Negotiate aggressively for maximum settlement",
        "Take your case to trial if the insurance company won't pay fairly",
      ],
    },
    compensation: {
      heading: "Compensation You May Recover",
      items: [
        "Medical expenses (past and future)",
        "Lost wages and loss of earning capacity",
        "Pain and suffering",
        "Property damage",
        "Loss of enjoyment of life",
        "Punitive damages in cases of gross negligence",
      ],
    },
    houstonContext: {
      heading: "Car Accidents in Houston",
      content:
        "Houston consistently ranks among the most dangerous cities for drivers in Texas. With congested highways like I-10, I-45, and Loop 610, accidents are unfortunately common. Our Houston office understands local traffic patterns, dangerous intersections, and the tactics used by local insurance adjusters. We're ready to fight for Houston drivers.",
    },
    relatedAreas: ["truck-accident", "motorcycle-accident", "wrongful-death"],
  },

  "truck-accident": {
    slug: "truck-accident",
    title: "Truck Accident",
    metaTitle: "Truck Accident Lawyer Houston TX | 18-Wheeler Accidents | Pacheco Couceiro",
    metaDescription:
      "18-wheeler accident in Houston? Our attorneys handle complex truck accident cases. We know FMCSA regulations. No win, no fee. Call now.",
    heroSubtitle:
      "18-wheelers cause devastating injuries. Our attorneys know federal trucking regulations and hold trucking companies accountable.",
    whatIs: {
      heading: "The Complexity of Truck Accident Cases",
      paragraphs: [
        "Truck accidents are among the most complex personal injury cases. Unlike car accidents, they often involve multiple parties: the truck driver, the trucking company, cargo loaders, and equipment manufacturers.",
        "Commercial trucks are governed by Federal Motor Carrier Safety Administration (FMCSA) regulations. These rules cover driver hours, maintenance requirements, cargo securement, and more. Violations of these regulations can be powerful evidence in your case.",
        "Due to the massive weight difference between an 18-wheeler and a passenger vehicle, injuries are often catastrophic or fatal. Our attorneys have the experience to handle these high-stakes cases.",
      ],
    },
    howWeHelp: {
      heading: "Our Approach to Truck Accident Cases",
      points: [
        "Preserve critical evidence before it's destroyed (black box data, driver logs)",
        "Investigate FMCSA regulation violations",
        "Identify all liable parties (driver, trucking company, cargo loaders)",
        "Work with trucking industry experts",
        "Handle complex insurance coverage issues",
        "Fight for maximum compensation against large trucking companies",
      ],
    },
    compensation: {
      heading: "Damages in Truck Accident Cases",
      items: [
        "Extensive medical bills and rehabilitation costs",
        "Long-term disability and care needs",
        "Lost income and future earning capacity",
        "Pain, suffering, and emotional trauma",
        "Wrongful death damages for surviving family members",
        "Punitive damages for egregious violations",
      ],
    },
    houstonContext: {
      heading: "Truck Accidents on Houston's Highways",
      content:
        "Houston is a trucking hub, with I-10, I-45, and I-69 carrying massive amounts of commercial traffic daily. These highways see frequent 18-wheeler accidents, often with devastating consequences. Our Houston attorneys understand the local trucking industry and know how to build winning cases against major trucking companies.",
    },
    relatedAreas: ["car-accident", "wrongful-death", "workplace-injury"],
  },

  "wrongful-death": {
    slug: "wrongful-death",
    title: "Wrongful Death",
    metaTitle: "Wrongful Death Attorney Houston TX | Pacheco Couceiro",
    metaDescription:
      "Lost a loved one due to negligence? Our compassionate wrongful death attorneys fight for justice and compensation. Se habla español.",
    heroSubtitle:
      "Losing a loved one is devastating. Our compassionate attorneys fight for justice while you focus on healing.",
    whatIs: {
      heading: "Understanding Wrongful Death Claims in Texas",
      paragraphs: [
        "A wrongful death occurs when someone dies due to the negligence or intentional act of another person or entity. In Texas, surviving family members can file a lawsuit to recover damages for their loss.",
        "Texas law allows the surviving spouse, children, and parents of the deceased to file a wrongful death claim. The lawsuit must be filed within two years of the death.",
        "These cases require both legal expertise and compassion. Our attorneys handle the legal fight while you focus on grieving and healing with your family.",
      ],
    },
    howWeHelp: {
      heading: "How We Support Grieving Families",
      points: [
        "Handle all legal matters so you can focus on your family",
        "Investigate the circumstances of your loved one's death",
        "Work with experts to establish liability",
        "Calculate the full economic and non-economic value of your claim",
        "Negotiate with insurance companies on your behalf",
        "Take the case to trial if necessary to achieve justice",
      ],
    },
    compensation: {
      heading: "Wrongful Death Damages in Texas",
      items: [
        "Loss of financial support and earning capacity",
        "Loss of companionship, love, and guidance",
        "Mental anguish and emotional suffering",
        "Medical expenses before death",
        "Funeral and burial expenses",
        "Loss of inheritance",
      ],
    },
    houstonContext: {
      heading: "Wrongful Death Cases in Houston",
      content:
        "Wrongful death can result from car accidents, truck accidents, workplace injuries, medical malpractice, and more. In Houston, our attorneys have handled cases involving highway accidents, industrial accidents, and nursing home negligence. We fight for families across Harris County and surrounding areas.",
    },
    relatedAreas: ["car-accident", "truck-accident", "medical-malpractice"],
  },

  "slip-and-fall": {
    slug: "slip-and-fall",
    title: "Slip & Fall",
    metaTitle: "Slip and Fall Lawyer Houston TX | Premises Liability | Pacheco Couceiro",
    metaDescription:
      "Injured in a slip and fall accident? Property owners must maintain safe premises. Our attorneys fight for your compensation. No win, no fee.",
    heroSubtitle:
      "Property owners have a duty to maintain safe premises. When they fail, we hold them accountable.",
    whatIs: {
      heading: "Premises Liability and Slip & Fall Claims",
      paragraphs: [
        "Property owners and managers have a legal duty to maintain safe conditions for visitors. When they fail to address hazards, they can be held liable for injuries that result.",
        "Common causes of slip and fall accidents include wet floors, uneven surfaces, poor lighting, broken stairs, and inadequate maintenance. These hazards often go unaddressed despite being known to property owners.",
        "Slip and fall injuries can be serious, including broken bones, head injuries, spinal injuries, and more. Don't let a property owner's negligence go unpunished.",
      ],
    },
    howWeHelp: {
      heading: "Building Your Slip & Fall Case",
      points: [
        "Document the hazardous condition that caused your fall",
        "Gather evidence of the property owner's knowledge of the hazard",
        "Review maintenance records and incident reports",
        "Interview witnesses and review security footage",
        "Work with medical experts to document your injuries",
        "Fight for fair compensation from property owners and their insurers",
      ],
    },
    compensation: {
      heading: "Damages in Slip & Fall Cases",
      items: [
        "Medical expenses and rehabilitation",
        "Lost wages during recovery",
        "Pain and suffering",
        "Permanent disability or disfigurement",
        "Loss of quality of life",
        "Future medical care costs",
      ],
    },
    houstonContext: {
      heading: "Slip & Fall Accidents in Houston",
      content:
        "Houston's commercial properties, including shopping centers, restaurants, office buildings, and apartment complexes, must maintain safe conditions. Heavy rains can create slippery conditions that property owners must address. Our attorneys know Houston premises liability law and fight for injured victims throughout the city.",
    },
    relatedAreas: ["nursing-home-abuse", "workplace-injury", "car-accident"],
  },

  "motorcycle-accident": {
    slug: "motorcycle-accident",
    title: "Motorcycle Accident",
    metaTitle: "Motorcycle Accident Lawyer Houston TX | Pacheco Couceiro",
    metaDescription:
      "Injured in a motorcycle accident in Houston? Riders deserve aggressive representation. Our attorneys fight for bikers. No win, no fee.",
    heroSubtitle:
      "Motorcyclists face unique dangers on the road. We understand biker culture and fight for riders' rights.",
    whatIs: {
      heading: "Motorcycle Accidents and Texas Law",
      paragraphs: [
        "Motorcycle riders are particularly vulnerable on the road. Even with proper safety gear, a collision with a car or truck can cause severe injuries or death.",
        "Common causes of motorcycle accidents include drivers failing to see motorcycles, left-turn accidents, lane changing without checking blind spots, and road hazards. Unfortunately, motorcyclists are often unfairly blamed for accidents.",
        "Texas law treats motorcycles as vehicles with the same rights as cars. Our attorneys know how to fight the bias against bikers and prove the other driver's fault.",
      ],
    },
    howWeHelp: {
      heading: "Fighting for Motorcyclists' Rights",
      points: [
        "Investigate the accident and prove the other driver's fault",
        "Combat anti-biker bias in the claims process",
        "Document the full extent of your injuries",
        "Work with motorcycle accident reconstruction experts",
        "Handle insurance company tactics and lowball offers",
        "Fight for maximum compensation for your injuries",
      ],
    },
    compensation: {
      heading: "Motorcycle Accident Damages",
      items: [
        "Extensive medical bills and surgeries",
        "Long-term rehabilitation and therapy",
        "Lost income and earning capacity",
        "Pain, suffering, and emotional trauma",
        "Permanent scarring and disfigurement",
        "Motorcycle repair or replacement",
      ],
    },
    houstonContext: {
      heading: "Motorcycle Safety in Houston",
      content:
        "Houston's warm climate makes it popular for year-round riding, but busy highways and distracted drivers create constant danger for motorcyclists. From downtown Houston to the suburbs, our attorneys represent injured bikers throughout Harris County and beyond.",
    },
    relatedAreas: ["car-accident", "truck-accident", "wrongful-death"],
  },
};

export function getPracticeAreaContent(slug: string): PracticeAreaContent | undefined {
  return practiceAreaContent[slug];
}

export function getAllPracticeAreaSlugs(): string[] {
  return Object.keys(practiceAreaContent);
}
