import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contacto() {
  const formRef = useRef(null);
  const [enviando, setEnviando] = useState(false);
  const [ok, setOk] = useState("");
  const [err, setErr] = useState("");

  const validar = (data) => {
    if (!data.user_name?.trim()) return "El nombre es obligatorio.";
    if (!data.user_email?.trim()) return "El correo es obligatorio.";
    const mailOK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.user_email);
    if (!mailOK) return "El formato del correo no es válido.";
    if (!data.message?.trim()) return "El mensaje no puede estar vacío.";
    return "";
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setOk(""); setErr("");
    const data = Object.fromEntries(new FormData(formRef.current));
    const msg = validar(data);
    if (msg) { setErr(msg); return; }

    try {
      setEnviando(true);
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );
      setOk("Correo enviado correctamente ✅");
      formRef.current.reset();
    } catch (e) {
      setErr("No se pudo enviar el correo. Revisá configuración/IDs.");
      console.error(e);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main className="container">
      <div className="card" style={{maxWidth: 560, margin: "0 auto"}}>
        <h2>Contacto</h2>

        <form ref={formRef} onSubmit={sendEmail} className="u-row" style={{gap:12}}>
          <label>Nombre</label>
          <input className="input" type="text" name="user_name" placeholder="Tu nombre" required />

          <label>Dirección de Correo</label>
          <input className="input" type="email" name="user_email" placeholder="tunombre@mail.com" required />

          <label>Mensaje</label>
          <textarea className="input" name="message" rows={5} placeholder="Manda un Mensaje" required />

          <button className="btn" type="submit" disabled={enviando}>
            {enviando ? "Enviando..." : "Enviar"}
          </button>
        </form>

        {ok && <p style={{color:"#6ee7a8", marginTop:8}}>{ok}</p>}
        {err && <p style={{color:"#ff6b6b", marginTop:8}}>{err}</p>}
      </div>
    </main>
  );
  
}
