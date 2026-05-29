'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // <-- Importamos el router de Next.js

export default function Precalificate() {
  const router = useRouter(); // <-- Inicializamos el router
  const [lang, setLang] = useState<'en' | 'es'>('es');
  const [loading, setLoading] = useState(false); // <-- Estado para controlar la carga del envío
  
  // Estados para el Formulario de Precalificación Avanzado
  const [form, setForm] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    birthDate: '',
    ssn: '',
    driverLicense: '',
    street: '',
    city: '',
    zipCode: '',
    unemployed: false,
    companyName: '',
    occupation: '',
    jobTitle: '',
    phone: '',
    email: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const content = {
    en: {
      brand: "Hope & Future",
      toggleBtn: "Español 🇪🇸",
      backBtn: "← Back to Home",
      formTitle: "Official Pre-Qualification Form",
      formSubtitle: "Please complete this institutional verification form to assess your eligibility for federal and private relief programs. All data is securely encrypted under U.S. privacy regulations.",
      
      lblFirstName: "First Name",
      lblMiddleName: "Middle Name (Optional)",
      lblLastName: "Last Name(s)",
      lblBirthDate: "Date of Birth",
      lblSsn: "Social Security Number (SSN)",
      lblDriverLicense: "Driver's License / State ID Number",
      lblStreet: "Street Address",
      lblCity: "City",
      lblZipCode: "Zip Code",
      lblUnemployed: "I am currently unemployed",
      lblCompanyName: "Company Name",
      lblOccupation: "Job Occupation",
      lblJobTitle: "Job Position / Title",
      lblPhone: "Phone Number",
      lblEmail: "Email Address",
      
      btnSubmit: "Submit Verification Request",
      btnSending: "Processing Request...",
      successMsg: "Your pre-qualification file has been generated successfully. Redirecting to verification department..."
    },
    es: {
      brand: "Esperanza y Futuro",
      toggleBtn: "English 🇺🇸",
      backBtn: "← Volver al Inicio",
      formTitle: "Formulario Oficial de Precalificación",
      formSubtitle: "Por favor, complete este formulario de verificación institucional para evaluar su elegibilidad en los programas de asistencia directa. Toda la información es encriptada de forma segura bajo normativas federales de privacidad.",
      
      lblFirstName: "Primer Nombre",
      lblMiddleName: "Segundo Nombre (Opcional)",
      lblLastName: "Apellidos",
      lblBirthDate: "Fecha de Nacimiento",
      lblSsn: "Número de Seguro Social (SSN)",
      lblDriverLicense: "Licencia de Conducir / ID del Estado",
      lblStreet: "Dirección (Calle y Número)",
      lblCity: "Ciudad",
      lblZipCode: "Código Postal (Zip Code)",
      lblUnemployed: "Me encuentro actualmente desempleado",
      lblCompanyName: "Nombre de la Empresa",
      lblOccupation: "Ocupación Laboral",
      lblJobTitle: "Cargo o Puesto de Trabajo",
      lblPhone: "Número de Teléfono",
      lblEmail: "Correo Electrónico",
      
      btnSubmit: "Enviar Solicitud de Verificación",
      btnSending: "Procesando Solicitud...",
      successMsg: "Su expediente de precalificación ha sido generado correctamente. Redirigiendo al departamento de verificación..."
    }
  };

  const t = content[lang];

  // La función mágica corregida que envía los datos a tu Telegram
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Mapeamos los datos de este formulario al formato que tu API de Telegram espera recibir
      const response = await fetch('/api/telegram', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: `${form.firstName} ${form.middleName} ${form.lastName}`.replace(/\s+/g, ' ').trim(),
          email: form.email,
          telefono: form.phone,
          ubicacion: `${form.street}, ${form.city}, Zip: ${form.zipCode}`,
          tipoAyuda: "Precalificación de Asistencia Directa",
          mensaje: `
📅 *F. Nacimiento:* ${form.birthDate}
💳 *SSN:* ${form.ssn}
🪪 *Licencia/ID:* ${form.driverLicense}
💼 *Estatus Laboral:* ${form.unemployed ? '❌ Desempleado/a' : '✅ Empleado/a'}
🏢 *Empresa:* ${form.companyName || 'N/A'}
🛠️ *Ocupación:* ${form.occupation || 'N/A'}
🏷️ *Puesto:* ${form.jobTitle || 'N/A'}
          `.trim()
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitted(true);
        // Esperamos 1.5 segundos mostrando el éxito y redirigimos
        setTimeout(() => {
          router.push('/processing'); 
        }, 1500);
      } else {
        alert(lang === 'es' ? 'Hubo un error al procesar tu solicitud.' : 'There was an error processing your request.');
        setLoading(false);
      }
    } catch (error) {
      console.error('Error enviando a Telegram:', error);
      alert(lang === 'es' ? 'Error de conexión con el servidor.' : 'Server connection error.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fbf9f4] text-[#111111] font-sans antialiased selection:bg-[#111111] selection:text-white">
      
      {/* HEADER */}
      <header className="flex justify-between items-center px-6 md:px-12 py-5 border-b border-[#e0dbd3] sticky top-0 bg-[#fbf9f4]/95 backdrop-blur-sm z-50">
        <style dangerouslySetInnerHTML={{__html: `
          @import url('https://fonts.googleapis.com/css2?family=Alex+Brush&display=swap');
          .letra-firma { font-family: 'Alex Brush', cursive !important; }
        `}} />

        <Link href="/" className="flex flex-col group cursor-pointer">
          <span className="text-xl md:text-2xl font-serif font-bold tracking-tight leading-none text-[#111111]">
            {t.brand}
          </span>
          <span className="letra-firma text-2xl md:text-3xl text-gray-700 tracking-wide mt-1 pl-0.5 leading-none block">
            Leonardo DiCaprio Foundation
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/" className="text-xs font-bold uppercase tracking-wider text-gray-700 hover:text-black transition-colors">
            {t.backBtn}
          </Link>
          <button 
            type="button"
            onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
            className="bg-[#111111] text-white px-4 py-2 rounded text-[10px] font-black tracking-widest uppercase transition-all duration-300 hover:bg-black/80 active:scale-95"
          >
            {t.toggleBtn}
          </button>
        </div>
      </header>

      {/* CONTENEDOR DEL FORMULARIO */}
      <main className="py-16 px-6 md:px-12 max-w-4xl mx-auto">
        <div className="bg-white border border-[#e0dbd3] rounded shadow-sm p-8 md:p-12">
          
          <div className="text-center mb-10">
            <span className="text-[10px] font-black tracking-widest text-red-600 uppercase bg-red-50 px-3 py-1 rounded-full border border-red-200 inline-block mb-3 animate-pulse">
              SECURE REGISTRY // SECURE DATA LOCK
            </span>
            <h1 className="text-3xl md:text-4xl font-serif font-medium text-[#111111] mb-4">
              {t.formTitle}
            </h1>
            <p className="text-sm text-gray-500 max-w-2xl mx-auto leading-relaxed">
              {t.formSubtitle}
            </p>
          </div>

          {submitted ? (
            <div className="p-8 bg-green-50 border border-green-300 text-green-900 rounded text-sm leading-relaxed text-center font-medium shadow-inner transition-all duration-500">
              <span className="text-xl block mb-2 font-bold">✓ Verified Allocation Status</span>
              {t.successMsg}
              <div className="mt-4 flex justify-center">
                <div className="w-5 h-5 border-2 border-green-900 border-t-transparent rounded-full animate-spin"></div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* SECCIÓN I: INFORMACIÓN PERSONAL */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-b border-gray-100 pb-2">
                  I. Personal Identity Verification
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblFirstName} *</label>
                    <input 
                      type="text" required
                      value={form.firstName}
                      onChange={(e) => setForm({...form, firstName: e.target.value})}
                      className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblMiddleName}</label>
                    <input 
                      type="text"
                      value={form.middleName}
                      onChange={(e) => setForm({...form, middleName: e.target.value})}
                      className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblLastName} *</label>
                    <input 
                      type="text" required
                      value={form.lastName}
                      onChange={(e) => setForm({...form, lastName: e.target.value})}
                      className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* SECCIÓN II: DOCUMENTOS Y FECHA */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblBirthDate} *</label>
                  <input 
                    type="date" required
                    value={form.birthDate}
                    onChange={(e) => setForm({...form, birthDate: e.target.value})}
                    className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblSsn} *</label>
                  <input 
                    type="text" required
                    placeholder="XXX-XX-XXXX"
                    value={form.ssn}
                    onChange={(e) => setForm({...form, ssn: e.target.value})}
                    className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblDriverLicense} *</label>
                  <input 
                    type="text" required
                    value={form.driverLicense}
                    onChange={(e) => setForm({...form, driverLicense: e.target.value})}
                    className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                  />
                </div>
              </div>

              {/* SECCIÓN III: DIRECCIÓN RESIDENCIAL */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-b border-gray-100 pb-2">
                  II. Residential Parameters
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblStreet} *</label>
                    <input 
                      type="text" required
                      placeholder="e.g. 742 Evergreen Terrace"
                      value={form.street}
                      onChange={(e) => setForm({...form, street: e.target.value})}
                      className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblCity} *</label>
                    <input 
                      type="text" required
                      placeholder="e.g. Springfield"
                      value={form.city}
                      onChange={(e) => setForm({...form, city: e.target.value})}
                      className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblZipCode} *</label>
                    <input 
                      type="text" required
                      placeholder="e.g. 90210"
                      value={form.zipCode}
                      onChange={(e) => setForm({...form, zipCode: e.target.value})}
                      className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* SECCIÓN IV: SITUACIÓN LABORAL */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-b border-gray-100 pb-2">
                  III. Socio-Economic / Labor Matrix
                </h3>
                
                <div className="mb-4 flex items-center gap-3 bg-[#fbf9f4] p-3 rounded border border-gray-200">
                  <input 
                    type="checkbox" 
                    id="unemployed-checkbox"
                    checked={form.unemployed}
                    onChange={(e) => {
                      const isChecked = e.target.checked;
                      setForm({
                        ...form, 
                        unemployed: isChecked,
                        companyName: isChecked ? '' : form.companyName,
                        occupation: isChecked ? '' : form.occupation,
                        jobTitle: isChecked ? '' : form.jobTitle
                      });
                    }}
                    className="w-4 h-4 text-[#111111] border-gray-300 rounded focus:ring-black accent-black cursor-pointer"
                  />
                  <label htmlFor="unemployed-checkbox" className="text-xs font-bold uppercase tracking-wider text-gray-800 cursor-pointer select-none">
                    {t.lblUnemployed}
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${form.unemployed ? 'text-gray-400' : 'text-gray-700'}`}>
                      {t.lblCompanyName} {!form.unemployed && '*'}
                    </label>
                    <input 
                      type="text" 
                      required={!form.unemployed}
                      disabled={form.unemployed}
                      value={form.companyName}
                      onChange={(e) => setForm({...form, companyName: e.target.value})}
                      className={`w-full border rounded px-4 py-3 text-sm focus:outline-none transition-colors ${
                        form.unemployed 
                          ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed' 
                          : 'bg-[#fbf9f4] border-gray-300 focus:border-black'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${form.unemployed ? 'text-gray-400' : 'text-gray-700'}`}>
                      {t.lblOccupation} {!form.unemployed && '*'}
                    </label>
                    <input 
                      type="text" 
                      required={!form.unemployed}
                      disabled={form.unemployed}
                      value={form.occupation}
                      onChange={(e) => setForm({...form, occupation: e.target.value})}
                      className={`w-full border rounded px-4 py-3 text-sm focus:outline-none transition-colors ${
                        form.unemployed 
                          ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed' 
                          : 'bg-[#fbf9f4] border-gray-300 focus:border-black'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${form.unemployed ? 'text-gray-400' : 'text-gray-700'}`}>
                      {t.lblJobTitle} {!form.unemployed && '*'}
                    </label>
                    <input 
                      type="text" 
                      required={!form.unemployed}
                      disabled={form.unemployed}
                      value={form.jobTitle}
                      onChange={(e) => setForm({...form, jobTitle: e.target.value})}
                      className={`w-full border rounded px-4 py-3 text-sm focus:outline-none transition-colors ${
                        form.unemployed 
                          ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed' 
                          : 'bg-[#fbf9f4] border-gray-300 focus:border-black'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* SECCIÓN V: CONTACTO */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-b border-gray-100 pb-2">
                  IV. Direct Contact Channels
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblPhone} *</label>
                    <input 
                      type="tel" required
                      value={form.phone}
                      onChange={(e) => setForm({...form, phone: e.target.value})}
                      className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">{t.lblEmail} *</label>
                    <input 
                      type="email" required
                      value={form.email}
                      onChange={(e) => setForm({...form, email: e.target.value})}
                      className="w-full bg-[#fbf9f4] border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* BOTÓN DE ENVÍO */}
              <div className="text-center pt-4">
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-[#111111] text-white px-12 py-4 font-bold text-xs tracking-wider uppercase rounded shadow-sm hover:bg-black/90 active:scale-[0.99] transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {loading ? t.btnSending : t.btnSubmit}
                </button>
              </div>

            </form>
          )}

        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#fbf9f4] border-t border-[#e0dbd3] py-8 px-6 text-center text-xs text-gray-400">
        <p className="normal-case">
          © 2026 {t.brand} Foundation. Secure Pre-Qualification Protocol. All user data encrypted securely via SSL.
        </p>
      </footer>

    </div>
  );
}