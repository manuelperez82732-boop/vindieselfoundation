import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nombre, email, telefono, ubicacion, tipoAyuda, mensaje } = body;

    // Tus credenciales de Telegram integradas
    const TELEGRAM_TOKEN = '8673931129:AAHyba4IK_md3t1zGykrvgUKLXKASWvJX5I';
    const TELEGRAM_CHAT_ID = '8965640904';

    // Formateamos el mensaje de forma visualmente elegante para Telegram
    const textoTelegram = `
📩 *NUEVO REGISTRO RECIBIDO*
────────────────────────
👤 *Nombre:* ${nombre}
📧 *Correo:* ${email}
📞 *Teléfono:* ${telefono}
📍 *Ubicación:* ${ubicacion}
💼 *Tipo de Ayuda:* ${tipoAyuda}

📝 *Mensaje/Situación:*
"${mensaje}"
    `.trim();

    const url = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: textoTelegram,
        parse_mode: 'Markdown',
      }),
    });

    if (!res.ok) {
      const errorData = await res.json();
      console.error("Error respuesta Telegram:", errorData);
      throw new Error('Error al enviar mensaje a Telegram');
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error interno en API Telegram:", error);
    return NextResponse.json({ success: false, error: 'Internal Error' }, { status: 500 });
  }
}