import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import { Trophy, Map, ChartLine, Users, Info } from "lucide-react";

export default function RutaMaestriaJustificada() {
  const etapas = [
    {
      titulo: "Novato",
      color: "bg-blue-100",
      icono: <Trophy className="w-10 h-10 text-blue-600" />,
      descripcion: "Primera experiencia de estudio gamificado. Usa el método Pomodoro y recibe tu primera insignia.",
      progreso: 25,
      boton: "Iniciar Desafío",
      justificacion: "Diseñado para José Parker (Achiever–Explorer): Recompensa inmediata que combate la procrastinación. Responde al objetivo SMART de iniciar la constancia en 4 semanas.",
    },
    {
      titulo: "Aprendiz",
      color: "bg-green-100",
      icono: <Map className="w-10 h-10 text-green-600" />,
      descripcion: "Completa retos diarios, mantén rachas y gana logros. Empiezas a dominar la constancia.",
      progreso: 50,
      boton: "Ver Retos",
      justificacion: "Pensado para jugadores tipo Achiever y Socializer. Se promueve la motivación extrínseca mediante retos y logros, alineado con el escenario esperado de progreso continuo.",
    },
    {
      titulo: "Avanzado",
      color: "bg-yellow-100",
      icono: <ChartLine className="w-10 h-10 text-yellow-600" />,
      descripcion: "Gestiona tus metas semanales, revisa tus estadísticas y planifica tu crecimiento.",
      progreso: 75,
      boton: "Ver Estadísticas",
      justificacion: "Etapa de autonomía y autoevaluación. Reforzada para Explorers como José Parker, conectando con la misión SMART (autonomía y progreso visible).",
    },
    {
      titulo: "Maestro",
      color: "bg-purple-100",
      icono: <Users className="w-10 h-10 text-purple-600" />,
      descripcion: "Comparte tu experiencia, apoya a otros y lidera una comunidad de aprendizaje.",
      progreso: 100,
      boton: "Ir a Comunidad",
      justificacion: "Diseñado para Socializers como Alberta Ríos. Enfatiza colaboración y reconocimiento social, cumpliendo con el escenario esperado de comunidad activa y aprendizaje colaborativo.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex flex-col items-center p-8">
      <motion.h1
        className="text-4xl font-bold text-indigo-700 mb-8"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        🌟 Ruta hacia la Maestría
      </motion.h1>

      <div className="flex flex-col lg:flex-row gap-6 w-full max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 flex-grow">
          {etapas.map((etapa, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className={`${etapa.color} shadow-lg rounded-2xl border-none hover:scale-105 transition-transform`}>
                <CardHeader className="flex flex-col items-center text-center">
                  {etapa.icono}
                  <CardTitle className="text-2xl mt-2">{etapa.titulo}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center">
                  <p className="text-gray-700 text-center mb-4">{etapa.descripcion}</p>
                  <Progress value={etapa.progreso} className="w-full h-3 mb-4" />
                  <Button className="bg-indigo-600 hover:bg-indigo-700 text-white mb-2">
                    {etapa.boton}
                  </Button>
                  <div className="flex items-center text-sm text-gray-600 mt-2">
                    <Info className="w-4 h-4 mr-1 text-indigo-500" />
                    <span>{etapa.justificacion}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
