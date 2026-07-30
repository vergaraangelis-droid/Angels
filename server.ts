import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", app: "Diario Emocional de Clase" });
  });

  // AI Reflection Tutor Endpoint
  app.post("/api/reflect", async (req, res) => {
    try {
      const {
        subject,
        sessionType,
        primaryEmotion,
        secondaryEmotion,
        intensity,
        energy,
        achievements,
        triggers,
        management,
        nextTimeGoal,
        notes,
      } = req.body;

      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        // Fallback response if key is missing
        return res.json({
          validation: `Es totalmente comprensible que te hayas sentido ${primaryEmotion.toLowerCase()} en la clase de ${subject}. Registrar cómo te sientes es el primer paso para conocerte mejor.`,
          insight: `Identificar que situaciones como "${triggers || "las actividades de la sesión"}" afectan tu estado emocional te dará mayor control en las siguientes clases.`,
          copingStrategy: management ? `Notamos que intentaste: "${management}". ¡Sigue practicándolo! También puedes probar una pausa de respiración profunda antes de empezar la siguiente actividad.` : "Prueba tomar 3 respiraciones profundas contando hasta 4 al notar que sube la intensidad de tu emoción.",
          question: "¿Qué pequeña acción de hoy te hizo sentir más orgulloso/a de tu esfuerzo?",
          fallbackUsed: true,
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const prompt = `
Eres un tutor de educación emocional y acompañante pedagógico empático, cercano y comprensivo para estudiantes de escuela/colegio.
El estudiante acaba de terminar una sesión de clase y registró las siguientes reflexiones en su diario emocional:

- Materia/Tema: ${subject || "No especificada"}
- Tipo de actividad: ${sessionType || "General"}
- Emoción principal: ${primaryEmotion} (Intensidad: ${intensity}/10)
${secondaryEmotion ? `- Emoción secundaria: ${secondaryEmotion}` : ""}
- Nivel de energía: ${energy}
- ¿Qué logró hoy?: ${achievements || "No detallado"}
- ¿Qué situación o desafío desencadenó esa emoción?: ${triggers || "No detallado"}
- ¿Cómo reaccionó o gestionó la emoción?: ${management || "No detallado"}
- ¿Qué quiere probar diferente en la próxima clase?: ${nextTimeGoal || "No detallado"}
- Notas/Pensamientos libres: ${notes || "Ninguna"}

Por favor, proporciona una respuesta en JSON estructurado con el siguiente esquema exacto:
{
  "validation": "Un mensaje cálido de 2 oraciones validando sus sentimientos sin juzgar.",
  "insight": "Una reflexión breve (2 oraciones) conectando su experiencia con su autoconocimiento y aprendizaje.",
  "copingStrategy": "Una estrategia o técnica práctica y realista (micro-consejo de 2 oraciones) para aplicar en su próxima clase de esta materia.",
  "question": "Una pregunta abierta y motivadora para seguir reflexionando con calma."
}

Responde exclusivamente en idioma español estándar y amigable. No agregues markdown ni explicaciones fuera del JSON.
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      });

      const responseText = response.text || "";
      let parsed;
      try {
        parsed = JSON.parse(responseText);
      } catch {
        parsed = {
          validation: `Es completamente natural experimentar ${primaryEmotion} durante ${subject}.`,
          insight: "Cada sesión de clase te brinda nueva información sobre tus fortalezas y tus reacciones.",
          copingStrategy: "Para la próxima clase, recuerda hacer una pausa activa si sientes abrumación o pedir apoyo a tiempo.",
          question: "¿Qué aprendizaje positivo te llevas de esta sesión para tu vida cotidiana?",
        };
      }

      res.json(parsed);
    } catch (error: any) {
      console.error("Error in /api/reflect:", error);
      res.status(500).json({
        error: "No se pudo generar la reflexión automática en este momento.",
        validation: "Gracias por registrar tus emociones hoy. Tu autoconocimiento sigue creciendo con cada registro.",
        insight: "Expresar lo que sientes en la clase fortalece tu inteligencia emocional.",
        copingStrategy: "Recuerda respirar hondo y felicitarte por el trabajo realizado hoy.",
        question: "¿Cómo te gustaría sentirte al comenzar la clase de mañana?",
      });
    }
  });

  // Vite or static serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

startServer();
