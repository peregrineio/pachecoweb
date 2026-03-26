export const FIRM = {
  name: 'Pacheco Couceiro Law Firm',
  phone: process.env.NEXT_PUBLIC_HOUSTON_PHONE || '(713) 555-1818',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '19565181818',
  email: 'houston@pcinjury.com',
  address: { street: 'Houston, TX', city: 'Houston', state: 'TX' },
  hours: 'Available 24/7 for free consultations',
  tagline: 'Fighting For The Compensation You Deserve',
  noWinNoFee: 'No Win. No Fee.',
}

export const PRACTICE_AREAS = [
  { slug: 'car-accident', en: 'Car Accident', es: 'Accidente de Auto', icon: 'car' },
  { slug: 'truck-accident', en: 'Truck Accident', es: 'Accidente de Camion', icon: 'truck' },
  { slug: 'motorcycle-accident', en: 'Motorcycle Accident', es: 'Accidente de Moto', icon: 'bike' },
  { slug: 'slip-and-fall', en: 'Slip & Fall', es: 'Caida por Resbalon', icon: 'alert' },
  { slug: 'wrongful-death', en: 'Wrongful Death', es: 'Muerte por Negligencia', icon: 'heart' },
  { slug: 'medical-malpractice', en: 'Medical Malpractice', es: 'Negligencia Medica', icon: 'stethoscope' },
  { slug: 'workplace-injury', en: 'Workplace Injury', es: 'Lesion Laboral', icon: 'hard-hat' },
  { slug: 'dog-bite', en: 'Dog Bite', es: 'Mordedura de Perro', icon: 'paw' },
  { slug: 'nursing-home-abuse', en: 'Nursing Home Abuse', es: 'Abuso en Hogar de Ancianos', icon: 'home' },
  { slug: 'defective-product', en: 'Defective Product', es: 'Producto Defectuoso', icon: 'package' },
  { slug: 'boating-accident', en: 'Boating Accident', es: 'Accidente de Lancha', icon: 'anchor' },
  { slug: 'birth-injury', en: 'Birth Injury', es: 'Lesion de Nacimiento', icon: 'baby' },
] as const

export const ATTORNEYS = [
  {
    name: 'Marco Pacheco',
    title: 'Founding Partner',
    education: ["LLM — St. Mary's University", 'JD — Universidad de Monterrey'],
    bar: ['Texas Bar', 'New York Bar'],
    languages: ['English', 'Spanish'],
    bio: 'Attorney Marco Pacheco founded his firm in 2016 with a singular mission: aggressive, client-first legal representation. Licensed in Texas and New York, he has advised thousands of clients through complex personal injury cases.',
    initials: 'MP',
  },
  {
    name: 'Alfonso Couceiro',
    title: 'Partner',
    education: ['LLM — UCLA School of Law (Masin Award)', 'LLB — Universidad Pontificia de Comillas, Madrid'],
    bar: ['Texas Bar', 'Spain Bar'],
    languages: ['English', 'Spanish', 'French', 'Italian'],
    bio: 'With 16+ years of experience and an LLM from UCLA where he earned the Masin Family Academic Excellence Gold Award, Alfonso brings elite international legal expertise to every case.',
    initials: 'AC',
  },
  {
    name: 'Alex Gonzalez',
    title: 'Partner — Houston Office',
    education: ['JD — South Texas College of Law Houston', 'BBA — University of Texas San Antonio'],
    bar: ['Texas Bar'],
    languages: ['English', 'Spanish'],
    bio: 'Born in Brownsville, Alex is a litigation-focused personal injury attorney who dreamed of fighting for people in the courtroom. As head of the Houston office, he brings that courtroom energy to every Houston client.',
    initials: 'AG',
  },
] as const

export const OFFICES = [
  {
    city: 'Houston',
    address: 'Houston, TX',
    phone: '(713) 555-1818',
    isPrimary: true,
  },
  {
    city: 'Brownsville',
    address: 'Brownsville, TX',
    phone: '(956) 518-1818',
    isPrimary: false,
  },
  {
    city: 'San Antonio',
    address: 'San Antonio, TX',
    phone: '(210) 555-1818',
    isPrimary: false,
  },
  {
    city: 'Monterrey',
    address: 'Monterrey, Mexico',
    phone: '+52 81 1234 5678',
    isPrimary: false,
  },
] as const

export const CASE_TYPES = [
  { value: 'car-accident', label: 'Car Accident' },
  { value: 'truck-accident', label: 'Truck Accident' },
  { value: 'motorcycle-accident', label: 'Motorcycle Accident' },
  { value: 'slip-and-fall', label: 'Slip & Fall' },
  { value: 'wrongful-death', label: 'Wrongful Death' },
  { value: 'medical-malpractice', label: 'Medical Malpractice' },
  { value: 'workplace-injury', label: 'Workplace Injury' },
  { value: 'other', label: 'Other' },
] as const
