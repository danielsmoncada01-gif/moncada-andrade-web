// Implementación técnica base – React (Next.js compatible)
// Moncada & Andrade S.A.S.

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// =============================
// ESTRUCTURA DE RUTAS – NEXT.JS
// =============================
// CONTENIDO JURÍDICO POR ÁREA (FASE 2 – PASO 3)

// =============================
// /app/page.jsx -> Home
// /app/firma/page.jsx -> Firma
// /app/areas/penal/page.jsx
// /app/areas/civil/page.jsx
// /app/areas/comercial/page.jsx
// /app/areas/laboral/page.jsx
// /app/blog/page.jsx
// /app/contacto/page.jsx

export default function HomePage() {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Solicitud enviada. Nos comunicaremos pronto.");
  };

  // =============================
// HOME
// =============================

return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <section className="p-10 bg-black text-white">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold"
        >
          Moncada & Andrade S.A.S.
        </motion.h1>
        <p className="mt-4 max-w-xl">
          Firma de abogados en Bogotá D.C. especializada en Derecho Penal, Civil,
          Comercial y Laboral.
        </p>
        <Button className="mt-6">Agendar asesoría</Button>
      </section>

      <section className="p-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ÁREAS DE PRÁCTICA */}
        {["Penal", "Civil", "Comercial", "Laboral"].map((area) => (
          <Card key={area}>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold">Derecho {area}</h2>
              <p className="mt-2 text-sm">
                Asesoría y representación jurídica especializada.
              </p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="p-10 bg-white">
        <h2 className="text-2xl font-bold mb-4">Solicitud de evaluación jurídica</h2>
        <form onSubmit={handleSubmit} className="max-w-xl space-y-4">
          <input name="nombre" placeholder="Nombre completo" className="w-full p-2 border rounded" required onChange={handleChange} />
          <input name="email" type="email" placeholder="Correo electrónico" className="w-full p-2 border rounded" required onChange={handleChange} />
          <input name="telefono" placeholder="Teléfono / WhatsApp" className="w-full p-2 border rounded" required onChange={handleChange} />
          <select name="area" className="w-full p-2 border rounded" required onChange={handleChange}>
            <option value="">Área jurídica</option>
            <option value="Penal">Derecho Penal</option>
            <option value="Civil">Derecho Civil</option>
            <option value="Comercial">Derecho Comercial</option>
            <option value="Laboral">Derecho Laboral</option>
          </select>
          <textarea name="mensaje" placeholder="Describa brevemente su caso" className="w-full p-2 border rounded" required onChange={handleChange} />
          <label className="text-sm flex gap-2">
            <input type="checkbox" required />
            Autorizo el tratamiento de mis datos personales conforme a la Ley 1581 de 2012.
          </label>
          <Button type="submit">Enviar solicitud</Button>
          <a
            href="https://wa.me/573000000000?text=Hola%20Moncada%20%26%20Andrade%20S.A.S.%2C%20deseo%20solicitar%20una%20evaluaci%C3%B3n%20jur%C3%ADdica."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-full p-2 border rounded bg-green-600 text-white"
          >
            Contactar por WhatsApp
          </a>
          <a
            href="https://calendly.com/moncadaandrade/consulta-juridica"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-full p-2 border rounded bg-blue-700 text-white"
          >
            Agendar consulta jurídica
          </a>
        </form>
      </section>
    </main>
        </section>
    </main>
  );
}

// =============================
// ÁREA: DERECHO PENAL
// =============================
export function PenalPage() {
  return (
    <section className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">Derecho Penal</h1>
      <p className="mt-4">
        Defensa penal estratégica en todas las etapas del proceso penal, con
        estricto respeto por el debido proceso, la presunción de inocencia y los
        derechos fundamentales del investigado o acusado.
      </p>
      <ul className="mt-4 list-disc pl-6">
        <li>Indagación e investigación</li>
        <li>Audiencias preliminares</li>
        <li>Juicio oral</li>
        <li>Recursos y ejecución de la pena</li>
      </ul>
    </section>
  );
}

// =============================
// ÁREA: DERECHO CIVIL
// =============================
export function CivilPage() {
  return (
    <section className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">Derecho Civil</h1>
      <p className="mt-4">
        Asesoría y representación en controversias patrimoniales, contractuales
        y de responsabilidad civil, con enfoque preventivo y litigioso.
      </p>
      <ul className="mt-4 list-disc pl-6">
        <li>Procesos declarativos</li>
        <li>Responsabilidad civil</li>
        <li>Contratos y obligaciones</li>
        <li>Procesos ejecutivos</li>
      </ul>
    </section>
  );
}

// =============================
// ÁREA: DERECHO COMERCIAL
// =============================
export function ComercialPage() {
  return (
    <section className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">Derecho Comercial</h1>
      <p className="mt-4">
        Acompañamiento jurídico empresarial en la estructuración, ejecución y
        resolución de conflictos comerciales.
      </p>
      <ul className="mt-4 list-disc pl-6">
        <li>Contratos mercantiles</li>
        <li>Conflictos societarios</li>
        <li>Recuperación de cartera</li>
        <li>Procesos concursales</li>
      </ul>
    </section>
  );
}

// =============================
// ÁREA: DERECHO LABORAL
// =============================
export function LaboralPage() {
  return (
    <section className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">Derecho Laboral</h1>
      <p className="mt-4">
        Representación y asesoría en relaciones laborales individuales y
        colectivas, desde la prevención del conflicto hasta el litigio judicial,
        con estricto cumplimiento de la normatividad laboral y de seguridad social.
      </p>
      <ul className="mt-4 list-disc pl-6">
        <li>Despidos, sanciones y procesos disciplinarios</li>
        <li>Demandas laborales y defensa patronal</li>
        <li>Seguridad social integral</li>
        <li>Conciliaciones y negociación laboral</li>
      </ul>
    </section>
  );
}

// =============================
// PÁGINA: LA FIRMA
// =============================
export function FirmaPage() {
  return (
    <section className="p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold">Moncada & Andrade S.A.S.</h1>
      <p className="mt-4">
        Somos una firma de abogados con sede en Bogotá D.C., estructurada para
        brindar asesoría y representación jurídica estratégica en asuntos de alta
        relevancia penal, civil, comercial y laboral.
      </p>

      <p className="mt-4">
        Nuestro ejercicio profesional se fundamenta en la ética, el rigor técnico
        y la defensa irrestricta de los derechos e intereses legítimos de nuestros
        clientes, bajo los parámetros del ordenamiento jurídico colombiano.
      </p>

      <h2 className="text-2xl font-semibold mt-6">Nuestro método de trabajo</h2>
      <ul className="mt-4 list-disc pl-6">
        <li>Estudio jurídico integral del caso</li>
        <li>Definición de estrategia legal viable</li>
        <li>Comunicación clara y permanente</li>
        <li>Actuación diligente y documentada</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6">Principios institucionales</h2>
      <ul className="mt-4 list-disc pl-6">
        <li>Legalidad y transparencia</li>
        <li>Lealtad procesal</li>
        <li>Responsabilidad profesional</li>
        <li>Confidencialidad absoluta</li>
      </ul>
    </section>
  );
}
