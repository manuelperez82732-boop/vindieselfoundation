'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [lang, setLang] = useState<'en' | 'es'>('es');
  
  // Estados para el Formulario de Asistencia
  const [assistanceForm, setAssistanceForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    aidType: '',
    message: ''
  });
  const [assistanceSubmitted, setAssistanceSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Estados para el Footer (Suscripción)
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Estados para los Modales Informativos (Footer/Enlaces)
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const content = {
    en: {
      brand: "Hope & Future",
      nav: ["Our Mission", "Financial Aid", "Transparency", "About Us"],
      toggleBtn: "Español 🇪🇸",
      heroTag: "Direct Financial Support for Vulnerable Families in the United States",
      heroDesc: "The Leonardo DiCaprio Foundation – Hope & Future channels economic assistance programs to provide stability, dignity, and relief to older adults and families facing urgent situations within the U.S., regardless of their nationality.",
      heroBtn: "Apply for Assistance",
      prioritiesTitle: "Strategic Focus Areas",
      prioritiesDesc: "We operate under strict standards of institutional integrity, ensuring that resources reach those who need them most through secure transfers via major U.S. banking institutions.",
      prioritiesBtn: "Institutional Framework",
      
      // Formulario
      formTitle: "Application for Economic Assistance",
      formSubtitle: "Please complete the official form below. All applications are treated with strict confidentiality and absolute adherence to U.S. privacy regulations. No banking credentials, passwords, or PIN numbers will ever be requested.",
      lblLabel: "Full Name",
      lblEmail: "Email Address",
      lblPhone: "Phone Number",
      lblLocation: "City and State (Within the United States)",
      lblAidType: "Type of Assistance Needed",
      lblMessage: "Brief explanation of your current situation",
      lblSelect: "Select an option...",
      opt1: "Support for Older Adults",
      opt2: "Family Economic Stabilization",
      opt3: "Urgent Humanitarian Aid / Health Support",
      btnSubmitForm: "Submit Official Application",
      btnSubmitting: "Sending Application...",
      formSuccess: "Your application has been received successfully. Our institutional review committee will evaluate your case and contact you via email or phone within 5 to 7 business days.",

      // Sección de Marco Institucional
      frameworkTitle: "Institutional Framework & Governance",
      frameworkDesc: "The foundation operates as an audited philanthropic entity dedicated to community relief. Below is our protocol for responsible assistance:",
      f1_title: "1. Rigorous Evaluation",
      f1_desc: "Every assistance request goes through a socio-economic validation process to verify vulnerability criteria, guaranteeing that funds go directly to families requiring urgent stability.",
      f2_title: "2. Secure Banking Channel",
      f2_desc: "Approved grants are cleared via electronic funds transfer (ACH/Wire) directly to the beneficiary's savings or checking account at certified national institutions like Wells Fargo, Chase, and Bank of America.",
      f3_title: "3. Responsible Assistance",
      f3_desc: "We do not charge management fees, advance payments, or administrative costs. Support is completely free, straightforward, and objective.",
      f4_title: "4. Data Protection",
      f4_desc: "Under strict federal privacy norms, we never request sensitive credentials. Your personal information is encrypted and used solely for identity and residency validation.",

      // Tarjetas de Prioridades
      t1: "Community Economic Stabilization",
      d1: "We grant direct financial assistance and resources to individuals and core families navigating critical economic transitions within the United States.",
      t2: "Comprehensive Humanitarian Relief",
      d2: "We deliver immediate economic support designed to restore social wellness, bringing hope and stability to homes in high-vulnerability contexts.",
      t3: "Equity and Social Inclusion",
      d3: "We eliminate barriers to access by offering structural aid to residents across the nation, ensuring support based solely on real and urgent needs.",
      t4: "Dignity and Protection for Older Adults",
      d4: "A core pillar of our mission: we fund specialized financial relief programs to ensure security, healthcare access, and quality of life for our seniors.",
      t5: "Development and Equal Opportunity",
      d5: "We invest in the economic resilience of families, providing a solid financial foundation so they can overcome systemic crises and rebuild their future.",
      t6: "Institutional Transparency and Banking Security",
      d6: "Every grant is strictly audited and disbursed through secure channels in partnership with major institutions like Wells Fargo, Chase, and Bank of America.",

      stayConnected: "Stay Connected",
      footerDesc: "Receive official updates on call for applications, financial aid distribution, and institutional reports directly in your inbox.",
      subscribe: "Subscribe",
      newsSuccessMsg: "Thank you for subscribing. You will receive our official updates shortly.",
      btnClose: "Close"
    },
    es: {
      brand: "Esperanza y Futuro",
      nav: ["Nuestra Misión", "Asistencia Financiera", "Transparencia", "Sobre Nosotros"],
      toggleBtn: "English 🇺🇸",
      heroTag: "Apoyo Económico Directo para Familias y Adultos Mayores en EE. UU.",
      heroDesc: "La Fundación Leonardo DiCaprio – Esperanza y Futuro canaliza programas de asistencia financiera para devolver la estabilidad, la dignidad y el alivio a las personas mayores y familias que atraviesan necesidades urgentes dentro de los Estados Unidos, sin distinción de su nacionalidad.",
      heroBtn: "Solicitar Asistencia Financiera",
      prioritiesTitle: "Nuestras Líneas de Acción",
      prioritiesDesc: "Operamos bajo los más estrictos estándares de integridad institucional, asegurando que el apoyo llegue de forma directa, transparente y segura a través de las principales entidades bancarias del país.",
      prioritiesBtn: "Marco Institucional",
      
      // Formulario
      formTitle: "Solicitud Oficial de Asistencia Económica",
      formSubtitle: "Por favor, complete el siguiente formulario oficial. Todas las solicitudes se manejan bajo estricta confidencialidad y apego legal. Recuerde que la fundación NUNCA le solicitará contraseñas, PIN ni usuarios bancarios.",
      lblLabel: "Nombre Completo",
      lblEmail: "Correo Electrónico",
      lblPhone: "Número de Teléfono",
      lblLocation: "Ciudad y Estado de Residencia (Dentro de EE. UU.)",
      lblAidType: "Tipo de Ayuda que Requiere",
      lblMessage: "Explicación breve de su situación actual",
      lblSelect: "Seleccione una opción...",
      opt1: "Apoyo Financiero para Adultos Mayores",
      opt2: "Estabilización Económica Familiar",
      opt3: "Asistencia Humanitaria Urgente / Salud",
      btnSubmitForm: "Enviar Solicitud Oficial",
      btnSubmitting: "Enviando Solicitud...",
      formSuccess: "Su solicitud ha sido registrada correctamente. Nuestro comité de revisión institucional evaluará su caso y se pondrá en contacto con usted por correo o teléfono en un lapso de 5 a 7 días hábiles.",

      // Sección de Marco Institucional
      frameworkTitle: "Marco Institucional y Gobernanza",
      frameworkDesc: "Operamos como una entidad filantrópica auditada y dedicada al alivio comunitario. A continuación, detallamos nuestro protocolo de asistencia responsable:",
      f1_title: "1. Evaluación Rigurosa",
      f1_desc: "Toda solicitud pasa por un proceso de validación socioeconómica para verificar criterios de vulnerabilidad, garantizando que los fondos lleguen directo a quienes necesitan estabilidad urgente.",
      f2_title: "2. Canal Bancario Seguro",
      f2_desc: "Los fondos autorizados son desembolsados mediante transferencia electrónica directa a la cuenta de ahorros o corriente del beneficiario en entidades nacionales certificadas como Wells Fargo, Chase y Bank of America.",
      f3_title: "3. Asistencia Gratuita y Responsable",
      f3_desc: "No solicitamos cobros de gestión, adelantos ni comisiones administrativas. Los apoyos económicos entregados son completamente gratuitos y de asignación directa.",
      f4_title: "4. Protección de Datos",
      f4_desc: "Bajo normativas estrictas de privacidad, nunca le pediremos credenciales de acceso. Su información personal es encriptada y utilizada exclusivamente para fines de validación de identidad y residencia.",

      // Tarjetas de Prioridades
      t1: "Estabilización Económica Comunitaria",
      d1: "Otorgamos subvenciones directas y recursos financieros a personas y núcleos familiares que atraviesan transiciones económicas críticas dentro de los Estados Unidos.",
      t2: "Alivio Humanitario y Acompañamiento",
      d2: "Proveemos un respaldo económico inmediato diseñado para restaurar el bienestar social, devolviendo la certidumbre y la seguridad a los hogares más vulnerables.",
      t3: "Inclusión Social y Universalidad",
      d3: "Eliminamos las barreras de acceso ofreciendo asistencia a residentes de todo el país, garantizando un proceso de selección basado únicamente en la necesidad real.",
      t4: "Dignity y Protección para el Adulto Mayor",
      d4: "Un pilar fundamental de nuestra misión: financiamos programas de apoyo económico especializados para asegurar el bienestar y la calidad de vida de nuestros mayores.",
      t5: "Devolución y Equidad de Oportunidades",
      d5: "Invertimos en la resiliencia económica de las familias, ofreciendo una base financiera sólida para superar crisis imprevistas y reconstruir su futuro con autonomía.",
      t6: "Transparencia Institucional y Respaldo Bancario",
      d6: "Cada asignación es auditada y distribuida de manera segura mediante transferencias directas a través de entidades reguladas como Wells Fargo, Chase y Bank of America.",

      stayConnected: "Mantente Conectado",
      footerDesc: "Recibe notificaciones oficiales sobre convocatorias de ayuda, distribución de fondos e informes anuales de transparencia.",
      subscribe: "Suscribirse",
      newsSuccessMsg: "Gracias por suscribirte. Recibirás nuestras actualizaciones oficiales en tu buzón.",
      btnClose: "Cerrar"
    }
  };

  const t = content[lang];

  const prioritiesData = [
    { title: t.t1, desc: t.d1, img: "/images/leo3.jpeg" },
    { title: t.t2, desc: t.d2, img: "/images/leo4.jpeg" },
    { title: t.t3, desc: t.d3, img: "/images/leo5.jpeg" },
    { title: t.t4, desc: t.d4, img: "/images/leo6.jpeg" },
    { title: t.t5, desc: t.d5, img: "/images/leo7.jpeg" },
    { title: t.t6, desc: t.d6, img: "/images/leo8.jpeg" },
  ];

  // Función de scroll suave para los componentes nativos
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Manejo de envío del Formulario de Asistencia con integración a Telegram
  const handleAssistanceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Mapeamos las keys del formulario a los nombres que espera nuestra API de Telegram
      const payload = {
        nombre: assistanceForm.fullName,
        email: assistanceForm.email,
        telefono: assistanceForm.phone,
        ubicacion: assistanceForm.location,
        tipoAyuda: assistanceForm.aidType,
        mensaje: assistanceForm.message
      };

      const response = await fetch('/api/telegram', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setAssistanceSubmitted(true);
        // Limpiamos los campos del formulario
        setAssistanceForm({ fullName: '', email: '', phone: '', location: '', aidType: '', message: '' });
        setTimeout(() => setAssistanceSubmitted(false), 10000); // Ocultar mensaje tras 10 segs
      } else {
        alert('Hubo un problema al procesar el envío. Por favor, inténtelo de nuevo.');
      }
    } catch (error) {
      console.error('Error al enviar el formulario:', error);
      alert('Error de conexión. Inténtelo más tarde.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Manejo de envío del Newsletter en el Footer
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim() !== '') {
      setNewsletterSuccess(true);
      setNewsletterEmail('');
      setTimeout(() => setNewsletterSuccess(false), 6000);
    }
  };

  return (
    <div className="min-h-screen bg-[#fbf9f4] text-[#111111] font-sans antialiased selection:bg-[#111111] selection:text-white">
      
      {/* HEADER INSTITUCIONAL */}
      <header className="flex justify-between items-center px-6 md:px-12 py-5 border-b border-[#e0dbd3] sticky top-0 bg-[#fbf9f4]/95 backdrop-blur-sm z-50 transition-all duration-300">
        <style dangerouslySetInnerHTML={{__html: `
          @import url('https://fonts.googleapis.com/css2?family=Alex+Brush&display=swap');
          .letra-firma { font-family: 'Alex Brush', cursive !important; }
        `}} />

        <div className="flex flex-col group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="text-xl md:text-2xl font-serif font-bold tracking-tight leading-none text-[#111111]">
            {t.brand}
          </span>
          <span className="letra-firma text-2xl md:text-3xl text-gray-700 tracking-wide mt-1 pl-0.5 leading-none block">
            Leonardo DiCaprio Foundation
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-wider text-gray-800">
          <span onClick={() => scrollToSection('mision')} className="cursor-pointer hover:text-black transition-colors relative">
            {t.nav[0]}
          </span>
          <Link href="/precalificate" className="cursor-pointer hover:text-black transition-colors relative">
            {t.nav[1]}
          </Link>
          <span onClick={() => scrollToSection('transparencia')} className="cursor-pointer hover:text-black transition-colors relative">
            {t.nav[2]}
          </span>
          <span onClick={() => scrollToSection('mision')} className="cursor-pointer hover:text-black transition-colors relative">
            {t.nav[3]}
          </span>
          <button 
            onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
            className="bg-[#111111] text-white px-4 py-2 rounded text-[10px] font-black tracking-widest uppercase transition-all duration-300 hover:bg-black/80 active:scale-95"
          >
            {t.toggleBtn}
          </button>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section id="mision" className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 flex flex-col md:flex-row gap-16 items-center">
        <div className="flex-1 space-y-6 text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium leading-[1.15] tracking-tight text-[#111111]">
            {t.heroTag}
          </h1>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-xl font-normal">
            {t.heroDesc}
          </p>
          <div className="pt-2">
            <Link 
              href="/precalificate"
              className="inline-block border-2 border-[#111111] bg-[#111111] text-white px-8 py-3.5 font-bold text-xs tracking-wider uppercase rounded shadow-sm hover:bg-transparent hover:text-[#111111] transition-all duration-300"
            >
              {t.heroBtn}
            </Link>
          </div>
        </div>

        <div className="flex-1 w-full relative h-[400px] md:h-[480px] hidden md:block select-none">
          <div 
            className="absolute top-0 left-[5%] w-[60%] h-[80%] bg-cover bg-center shadow-xl border-4 border-white rounded-sm"
            style={{ backgroundImage: "url('/images/leo1.jpeg')" }}
          />
          <div 
            className="absolute bottom-0 right-[5%] w-[52%] h-[72%] bg-cover bg-center shadow-2xl border-4 border-white rounded-sm z-10"
            style={{ backgroundImage: "url('/images/leo2.jpeg')" }}
          />
        </div>
      </section>

      {/* PRIORITIES & ACTION AREAS SECTION */}
      <section id="transparencia" className="bg-white border-t border-[#e0dbd3] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-400 block mb-3">
            Institutional Impact
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-[#111111] mb-5">
            {t.prioritiesTitle}
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl mb-8 leading-relaxed">
            {t.prioritiesDesc}
          </p>
          <button 
            onClick={() => scrollToSection('marco-institucional')}
            className="bg-[#111111] text-white px-6 py-2.5 rounded text-xs font-bold tracking-widest uppercase hover:bg-black/90 transition-all duration-200 mb-16"
          >
            {t.prioritiesBtn}
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {prioritiesData.map((priority, index) => {
              const imageStyles = index === 1 
                ? { backgroundImage: `url('${priority.img}')`, backgroundPosition: '50% 30%' } 
                : { backgroundImage: `url('${priority.img}')` };

              return (
                <article key={index} className="group flex flex-col items-start bg-[#fbf9f4]/30 p-4 rounded hover:bg-[#fbf9f4]/60 transition-all duration-300">
                  <div 
                    className="h-56 w-full bg-cover bg-center mb-5 rounded-sm shadow-sm border border-gray-100" 
                    style={imageStyles}
                  />
                  <span className="text-[10px] font-black tracking-widest text-gray-400 uppercase mb-2">
                    Area 0{index + 1}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#111111] leading-snug mb-3">
                    {priority.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-normal">
                    {priority.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FORMULARIO DE SOLICITUD DE ASISTENCIA */}
      <section id="formulario-ayuda" className="bg-[#fbf9f4] border-t border-[#e0dbd3] py-20 px-6 md:px-12">
        <div className="max-w-3xl mx-auto bg-white border border-[#e0dbd3] rounded shadow-sm p-8 md:p-12">
          <h2 className="text-3xl font-serif font-medium text-[#111111] mb-4 text-center">{t.formTitle}</h2>
          <p className="text-sm text-gray-500 mb-8 text-center leading-relaxed">
            {t.formSubtitle}
          </p>

          {assistanceSubmitted ? (
            <div className="p-6 bg-green-50 border border-green-300 text-green-800 rounded text-sm leading-relaxed text-center font-medium animate-fadeIn">
              ✓ {t.formSuccess}
            </div>
          ) : (
            <form onSubmit={handleAssistanceSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblLabel} *</label>
                  <input 
                    type="text" 
                    required
                    disabled={isSubmitting}
                    value={assistanceForm.fullName}
                    onChange={(e) => setAssistanceForm({...assistanceForm, fullName: e.target.value})}
                    className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblEmail} *</label>
                  <input 
                    type="email" 
                    required
                    disabled={isSubmitting}
                    value={assistanceForm.email}
                    onChange={(e) => setAssistanceForm({...assistanceForm, email: e.target.value})}
                    className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black disabled:opacity-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblPhone} *</label>
                  <input 
                    type="tel" 
                    required
                    disabled={isSubmitting}
                    value={assistanceForm.phone}
                    onChange={(e) => setAssistanceForm({...assistanceForm, phone: e.target.value})}
                    className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblLocation} *</label>
                  <input 
                    type="text" 
                    required
                    disabled={isSubmitting}
                    placeholder="e.g. Houston, TX"
                    value={assistanceForm.location}
                    onChange={(e) => setAssistanceForm({...assistanceForm, location: e.target.value})}
                    className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black disabled:opacity-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblAidType} *</label>
                <select 
                  required
                  disabled={isSubmitting}
                  value={assistanceForm.aidType}
                  onChange={(e) => setAssistanceForm({...assistanceForm, aidType: e.target.value})}
                  className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black appearance-none disabled:opacity-50"
                >
                  <option value="">{t.lblSelect}</option>
                  <option value="older-adults">{t.opt1}</option>
                  <option value="family-stabilization">{t.opt2}</option>
                  <option value="humanitarian-aid">{t.opt3}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblMessage} *</label>
                <textarea 
                  rows={4}
                  required
                  disabled={isSubmitting}
                  value={assistanceForm.message}
                  onChange={(e) => setAssistanceForm({...assistanceForm, message: e.target.value})}
                  className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black resize-none disabled:opacity-50"
                />
              </div>

              <div className="text-center pt-2">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full md:w-auto bg-[#111111] text-white px-10 py-4 font-bold text-xs tracking-wider uppercase rounded shadow-sm hover:bg-black transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? t.btnSubmitting : t.btnSubmitForm}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* SECCIÓN ADICIONAL: MARCO INSTITUCIONAL */}
      <section id="marco-institucional" className="bg-white border-t border-[#e0dbd3] py-20 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-serif font-medium text-[#111111] mb-4 text-center">{t.frameworkTitle}</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12 text-sm md:text-base">{t.frameworkDesc}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-[#e0dbd3] p-6 rounded-sm bg-[#fbf9f4]/40">
              <h3 className="font-serif text-lg font-bold text-[#111111] mb-2">{t.f1_title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{t.f1_desc}</p>
            </div>
            <div className="border border-[#e0dbd3] p-6 rounded-sm bg-[#fbf9f4]/40">
              <h3 className="font-serif text-lg font-bold text-[#111111] mb-2">{t.f2_title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{t.f2_desc}</p>
            </div>
            <div className="border border-[#e0dbd3] p-6 rounded-sm bg-[#fbf9f4]/40">
              <h3 className="font-serif text-lg font-bold text-[#111111] mb-2">{t.f3_title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{t.f3_desc}</p>
            </div>
            <div className="border border-[#e0dbd3] p-6 rounded-sm bg-[#fbf9f4]/40">
              <h3 className="font-serif text-lg font-bold text-[#111111] mb-2">{t.f4_title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{t.f4_desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER INSTITUCIONAL */}
      <footer className="bg-[#fbf9f4] border-t-2 border-[#111111] py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between gap-12">
          
          {/* Columna de Suscripción */}
          <div className="flex-1 max-w-md space-y-4">
            <h3 className="text-base font-bold uppercase tracking-wider text-[#111111]">
              {t.stayConnected}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {t.footerDesc}
            </p>
            
            {newsletterSuccess ? (
              <div className="p-3 bg-green-50 border border-green-200 text-green-800 rounded text-xs font-medium animate-fadeIn">
                ✓ {t.newsSuccessMsg}
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2 pt-2">
                <input 
                  type="email" 
                  placeholder="EMAIL ADDRESS *" 
                  required 
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 bg-white border border-[#e0dbd3] px-4 py-3 text-xs tracking-wider uppercase rounded-sm focus:outline-none focus:border-black transition-colors"
                />
                <button type="submit" className="bg-[#111111] text-white px-6 text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-black transition-colors whitespace-nowrap">
                  {t.subscribe}
                </button>
              </form>
            )}
          </div>

          {/* Columna de Enlaces Legales Modales */}
          <div className="flex flex-col justify-between items-start lg:items-end gap-6 text-[11px] font-bold tracking-wider uppercase text-gray-700">
            <div className="flex flex-wrap gap-x-6 gap-y-2 lg:justify-end">
              <span onClick={() => setActiveModal('contact')} className="cursor-pointer hover:text-black transition-colors">Contact</span>
              <span onClick={() => setActiveModal('careers')} className="cursor-pointer hover:text-black transition-colors">Careers</span>
              <span onClick={() => setActiveModal('privacy')} className="cursor-pointer hover:text-black transition-colors">Privacy Policy</span>
              <span onClick={() => setActiveModal('terms')} className="cursor-pointer hover:text-black transition-colors">Terms and Conditions</span>
            </div>
            <p className="text-gray-400 font-normal normal-case text-xs pt-4 lg:pt-0">
              © 2026 {t.brand} Foundation. This platform strictly provides audited philanthropic aid programs. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* MODAL SYSTEM */}
      {activeModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-[#e0dbd3] w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded p-6 md:p-8 space-y-6 shadow-2xl relative">
            
            {activeModal === 'contact' && (
              <>
                <h3 className="text-2xl font-serif font-bold text-[#111111]">Institutional Contact</h3>
                <p className="text-sm text-gray-600 leading-relaxed normal-case font-normal">
                  For official inquiries, institutional oversight, or press coordination, please reach our administrative operations at: 
                  <strong className="block mt-2 text-black">Email: corporate@leonardodicapriofoundation.org</strong>
                  <span className="block mt-1 text-xs text-gray-400">Headquarters location parameters under legal management inside Delaware / California, US.</span>
                </p>
              </>
            )}

            {activeModal === 'careers' && (
              <>
                <h3 className="text-2xl font-serif font-bold text-[#111111]">Careers & Professional Growth</h3>
                <p className="text-sm text-gray-600 leading-relaxed normal-case font-normal">
                  We are constantly looking for social workers, program reviewers, and administrative specialists to improve the speed of our economic delivery operations within American soil. 
                  <span className="block mt-3 font-medium text-black">Current Openings:</span>
                  <span className="block text-xs mt-1">• Remote Socio-Economic Case Evaluator (Full-Time)</span>
                  <span className="block text-xs">• Regional Community Relations Representative (Texas / New York)</span>
                </p>
              </>
            )}

            {activeModal === 'privacy' && (
              <>
                <h3 className="text-2xl font-serif font-bold text-[#111111]">Privacy Policy</h3>
                <div className="text-xs text-gray-600 leading-relaxed normal-case font-normal space-y-3">
                  <p><strong>1. Information Gathered:</strong> We only securely process validation profiles composed of full names, verified contact info, and state residency parameters in order to execute transparent auditing.</p>
                  <p><strong>2. Institutional Security:</strong> Under no circumstances do we require online corporate access details, secure passwords, or banking access metrics. Database structures comply strictly with United States encryption protocols.</p>
                </div>
              </>
            )}

            {activeModal === 'terms' && (
              <>
                <h3 className="text-2xl font-serif font-bold text-[#111111]">Terms & Conditions</h3>
                <div className="text-xs text-gray-600 leading-relaxed normal-case font-normal space-y-3">
                  <p><strong>1. Free Nature of Grants:</strong> This foundation allocates non-repayable monetary humanitarian resources. Any attempt to solicit money in our name constitutes fraud.</p>
                  <p><strong>2. Allocation Metrics:</strong> Grants are distributed transparently and responsibly on an as-needed basis through accredited financial institutions linked directly to banking frameworks in the United States.</p>
                </div>
              </>
            )}

            <div className="pt-4 flex justify-end border-t border-[#e0dbd3]">
              <button 
                onClick={() => setActiveModal(null)}
                className="bg-[#111111] text-white px-6 py-2 text-xs font-bold uppercase tracking-wider rounded hover:bg-black transition-colors"
              >
                {t.btnClose}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}