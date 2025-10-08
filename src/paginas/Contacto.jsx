// src/paginas/Contacto.jsx
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contacto() {
  const formRef = useRef(null);
  const [estado, setEstado] = useState({ enviando: false, ok: "", error: "" });

  // ⚠️ Asegurate de tener estas variables en .env con prefijo VITE_
  const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEstado({ enviando: true, ok: "", error: "" });

    // Si tu template usa variables {{name}}, {{email}}, {{message}}, {{time}}
    const params = {
      name: formRef.current.name.value,
      email: formRef.current.email.value,
      message: formRef.current.message.value,
      time: new Date().toLocaleString(),
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, params, { publicKey: PUBLIC_KEY });
      setEstado({ enviando: false, ok: "¡Mensaje enviado!", error: "" });
      formRef.current.reset();
    } catch (err) {
      setEstado({ enviando: false, ok: "", error: "No se pudo enviar. Revisa la consola." });
      console.error("EmailJS error:", err);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        minHeight: "80vh",
        gap: "30px",
      }}
    >
      {/* Formulario */}
      <div
        style={{
          flex: "1",
          maxWidth: "400px",
          padding: "20px",
          background: "#161a25",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.5)",
        }}
      >
        <h2>Contacto</h2>

        {/* IMPORTANTE: name de los inputs debe coincidir con las variables del template */}
        <form ref={formRef} onSubmit={handleSubmit}>
          <input
            name="name"
            type="text"
            placeholder="Tu nombre"
            required
            style={{ width: "100%", marginBottom: "10px" }}
          />
          <input
            name="email"
            type="email"
            placeholder="Dirección de Correo"
            required
            style={{ width: "100%", marginBottom: "10px" }}
          />
          <textarea
            name="message"
            placeholder="Mensaje"
            rows={5}
            required
            style={{ width: "100%", marginBottom: "10px" }}
          />
          <button type="submit" disabled={estado.enviando} style={{ width: "100%" }}>
            {estado.enviando ? "Enviando..." : "Enviar"}
          </button>
        </form>

        {estado.ok && <p style={{ color: "#6ea8fe", marginTop: 10 }}>{estado.ok}</p>}
        {estado.error && <p style={{ color: "#ff6b6b", marginTop: 10 }}>{estado.error}</p>}

        <p style={{ marginTop: "10px", fontSize: "13px", color: "#a7b0c0" }}>
          Todos los campos son obligatorios. <br />Nunca compartimos tus datos.
        </p>
      </div>

      {/* Mapa */}
      <div
        style={{
          flex: "1",
          maxWidth: "600px",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 2px 8px rgba(0,0,0,0.5)",
        }}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12187.90803368353!2d-65.39107962958927!3d-24.744495288687283!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x941bc11467ec719d%3A0x6d7a79e0e3d4f363!2sUCASAL!5e0!3m2!1ses-419!2sar!4v1759460611167!5m2!1ses-419!2sar"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Mapa UCASAL"
        />
      </div>
    </div>
  );
}
