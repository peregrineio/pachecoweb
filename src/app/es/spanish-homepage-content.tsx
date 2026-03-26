"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import {
  Car,
  Truck,
  Bike,
  AlertTriangle,
  Heart,
  Stethoscope,
  HardHat,
  Dog,
  Home,
  Package,
  Anchor,
  Baby,
  ArrowRight,
  Phone,
  Check,
  Swords,
  Users,
  DollarSign,
  Star,
  MapPin,
  Loader2,
} from "lucide-react";
import { FIRM, PRACTICE_AREAS, OFFICES } from "@/lib/constants";
import { Hero } from "@/components/sections/hero";

const formSchema = z.object({
  name: z.string().min(2, "Nombre requerido"),
  phone: z.string().min(10, "Teléfono requerido"),
  email: z.string().email().optional().or(z.literal("")),
  caseType: z.string().min(1, "Seleccione un tipo de caso"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  car: Car,
  truck: Truck,
  bike: Bike,
  alert: AlertTriangle,
  heart: Heart,
  stethoscope: Stethoscope,
  "hard-hat": HardHat,
  paw: Dog,
  home: Home,
  package: Package,
  anchor: Anchor,
  baby: Baby,
};

const reasonsEs = [
  {
    icon: Swords,
    title: "Estrategia Agresiva",
    description:
      "No nos conformamos con menos. Nuestros abogados luchan fuerte en negociaciones y en el tribunal.",
  },
  {
    icon: Users,
    title: "Equipo Bilingüe",
    description:
      "Inglés, español, francés, italiano. Nos comunicamos en su idioma para que nada se pierda.",
  },
  {
    icon: DollarSign,
    title: "Sin Ganar, No Cobramos",
    description:
      "Usted no paga nada a menos que ganemos. Cero costos por adelantado. Cero riesgo.",
  },
];

const testimonialsEs = [
  {
    quote:
      "Alex Gonzalez luchó duro por nuestra familia después del accidente de camión de mi esposo. Ellos manejaron todo.",
    name: "María R.",
    caseType: "Accidente de Camión",
    initials: "MR",
  },
  {
    quote:
      "Llamé a las 10pm después de mi accidente y alguien contestó. Profesionales, bilingües, y GANARON.",
    name: "Carlos M.",
    caseType: "Accidente de Auto",
    initials: "CM",
  },
  {
    quote:
      "Nos trataron como familia. Nunca nos dejaron sentirnos solos. Y cumplieron.",
    name: "Jennifer T.",
    caseType: "Muerte por Negligencia",
    initials: "JT",
  },
];

export function SpanishHomepageContent() {
  const areasRef = useRef(null);
  const areasInView = useInView(areasRef, { once: true, margin: "-100px" });

  const whyUsRef = useRef(null);
  const whyUsInView = useInView(whyUsRef, { once: true, margin: "-100px" });

  const formRef = useRef(null);
  const formInView = useInView(formRef, { once: true, margin: "-100px" });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const phoneNumber = FIRM.phone.replace(/\D/g, "");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "spanish-homepage" }),
      });
      setIsSuccess(true);
      reset();
    } catch {
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero Section - Using shared component with Spanish content */}
      <Hero lang="es" />

      {/* Trust Bar */}
      <section className="py-4 bg-cream">
        <div className="container-site">
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-navy text-sm uppercase tracking-wide">
            {[
              "10+ Años",
              "4 Oficinas en Texas",
              "Revisión de Caso Gratis",
              "Sin Ganar No Cobramos",
              "Hablamos Español",
              "24/7",
            ].map((item, index) => (
              <span key={item} className="flex items-center gap-4">
                {index > 0 && (
                  <span className="w-1.5 h-1.5 rounded-full bg-gold hidden md:block" />
                )}
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section ref={areasRef} className="py-20 md:py-28 bg-navy">
        <div className="container-site">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={areasInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="text-gold text-sm uppercase tracking-widest mb-4">
              Lo Que Manejamos
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-white">
              Luchamos Por{" "}
              <span className="text-gold italic">Víctimas De</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRACTICE_AREAS.slice(0, 6).map((area, index) => {
              const Icon = iconMap[area.icon] || AlertTriangle;
              return (
                <motion.div
                  key={area.slug}
                  initial={{ opacity: 0, y: 30 }}
                  animate={areasInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link
                    href={`/practice-areas/${area.slug}`}
                    className="group block p-6 rounded-xl bg-white/[0.04] border border-gold/20 hover:border-gold transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-gold" />
                      </div>
                      <div>
                        <h3 className="font-display text-white text-lg group-hover:text-gold transition-colors">
                          {area.es}
                        </h3>
                        <span className="text-gold text-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                          Ver Más <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={areasInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="text-center mt-10"
          >
            <Link
              href="/practice-areas"
              className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors"
            >
              Ver Todas las Áreas de Práctica
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Us */}
      <section ref={whyUsRef} className="py-20 md:py-28 bg-cream">
        <div className="container-site">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={whyUsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="text-gold text-sm uppercase tracking-widest mb-4">
              Por Qué Elegirnos
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-navy">
              La Diferencia Es{" "}
              <span className="text-gold italic">Cómo Luchamos</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {reasonsEs.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={whyUsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-8 border-t-[3px] border-gold shadow-sm"
                >
                  <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="font-display text-xl text-navy mb-3">
                    {reason.title}
                  </h3>
                  <p className="text-navy/70 leading-relaxed">
                    {reason.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* CTA Bar */}
          <motion.a
            href={`tel:${phoneNumber}`}
            initial={{ opacity: 0, y: 20 }}
            animate={whyUsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="block w-full bg-gold hover:bg-gold-light transition-colors rounded-xl p-6 md:p-8 text-center"
          >
            <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4">
              <Phone className="w-6 h-6 text-navy" />
              <span className="font-display text-navy text-xl md:text-2xl font-bold">
                ¿Listo Para Pelear? Llámenos Gratis 24/7
              </span>
              <span className="font-display text-navy text-xl md:text-2xl">
                — {FIRM.phone}
              </span>
            </div>
          </motion.a>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container-site">
          <div className="text-center mb-14">
            <p className="text-gold text-sm uppercase tracking-widest mb-4">
              Testimonios
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-navy">
              Escuche Directamente de Nuestros{" "}
              <span className="text-gold italic">Clientes</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonialsEs.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-cream rounded-xl p-8"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="font-display text-lg text-navy italic leading-relaxed mb-6">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center">
                    <span className="font-semibold text-gold text-sm">
                      {testimonial.initials}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-navy">{testimonial.name}</p>
                    <span className="text-xs text-gold">{testimonial.caseType}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section id="formulario" ref={formRef} className="py-20 md:py-28 bg-navy">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            >
              <p className="text-gold text-sm uppercase tracking-widest mb-4">
                Revisión de Caso Gratis
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-white leading-tight mb-8">
                Cuéntenos Lo Que Pasó.{" "}
                <span className="text-gold italic">
                  Le Diremos Cuánto Vale.
                </span>
              </h2>

              <ul className="space-y-4 mb-8">
                {[
                  "100% Consulta Gratuita",
                  "Disponible 24/7",
                  "Hablamos Español",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center">
                      <Check className="w-4 h-4 text-gold" />
                    </div>
                    <span className="text-cream/90">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="inline-block border-2 border-gold px-6 py-3 mb-8">
                <span className="font-display text-gold text-xl font-bold uppercase tracking-wider">
                  Sin Ganar. No Cobramos.
                </span>
              </div>

              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center gap-3 text-gold hover:text-gold-light transition-colors"
              >
                <Phone className="w-6 h-6" />
                <span className="font-display text-2xl md:text-3xl font-bold">
                  {FIRM.phone}
                </span>
              </a>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="bg-white rounded-xl p-8 border-t-4 border-gold"
            >
              {isSuccess ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-6">
                    <Check className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="font-display text-2xl text-navy mb-3">
                    ¡Recibimos Su Solicitud!
                  </h3>
                  <p className="text-navy/70">
                    Espere una llamada en 5 minutos.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      {...register("name")}
                      className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy"
                      placeholder="Su nombre completo"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">
                      Número de Teléfono *
                    </label>
                    <input
                      type="tel"
                      {...register("phone")}
                      className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy"
                      placeholder="(123) 456-7890"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">
                      Correo Electrónico
                    </label>
                    <input
                      type="email"
                      {...register("email")}
                      className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy"
                      placeholder="su@correo.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">
                      Tipo de Caso *
                    </label>
                    <select
                      {...register("caseType")}
                      className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy bg-white"
                    >
                      <option value="">Seleccione tipo de caso</option>
                      {PRACTICE_AREAS.map((area) => (
                        <option key={area.slug} value={area.slug}>
                          {area.es}
                        </option>
                      ))}
                    </select>
                    {errors.caseType && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.caseType.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">
                      Cuéntenos Lo Que Pasó
                    </label>
                    <textarea
                      {...register("message")}
                      rows={4}
                      className="w-full px-4 py-3 border border-navy/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy resize-none"
                      placeholder="Describa brevemente su situación..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gold hover:bg-gold-light text-navy font-semibold py-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        Obtener Mi Revisión de Caso Gratis
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-navy/40">
                    Al enviar, acepta ser contactado por nuestra firma.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="container-site">
          <div className="text-center mb-14">
            <p className="text-gold text-sm uppercase tracking-widest mb-4">
              Nuestras Ubicaciones
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-navy">
              Estamos Aquí{" "}
              <span className="text-gold italic">Cuando Nos Necesite</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OFFICES.map((office, index) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`p-6 rounded-xl bg-white ${
                  office.isPrimary ? "border-2 border-gold" : "border border-navy/10"
                }`}
              >
                {office.isPrimary && (
                  <span className="inline-block px-3 py-1 text-xs font-semibold text-navy bg-gold/20 rounded-full mb-4">
                    OFICINA PRINCIPAL
                  </span>
                )}
                <h3 className="font-display text-xl text-navy mb-3">
                  {office.city}
                </h3>
                <div className="flex items-start gap-2 text-navy/70 text-sm mb-3">
                  <MapPin className="w-4 h-4 mt-0.5 text-gold" />
                  <span>{office.address}</span>
                </div>
                <a
                  href={`tel:${office.phone.replace(/\D/g, "")}`}
                  className="flex items-center gap-2 text-gold hover:text-gold-dark transition-colors font-semibold"
                >
                  <Phone className="w-4 h-4" />
                  <span>{office.phone}</span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
