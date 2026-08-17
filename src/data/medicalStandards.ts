import { MedicalStandardSource } from '../types';

export const MEDICAL_STANDARDS: MedicalStandardSource[] = [
  {
    title: 'Protocolos de Triaje Clínico Estructurado',
    organization: 'Sistema de Triaje de Manchester (MTS) & START Triage',
    badge: 'Triaje Nivel I-IV',
    description: 'La clasificación de riesgo (Emergencia, Urgente, Moderado, Leve) sigue la escala cromática y los descriptores de discriminación fisiológica de algoritmos de triaje de urgencias validados internacionalmente.',
    link: 'https://www.who.int/emergencies/emergency-care',
  },
  {
    title: 'Guías de Primeros Auxilios y Resucitación',
    organization: 'Cruz Roja Internacional (IFRC) / American Heart Association (AHA / ERC)',
    badge: 'Soporte Vital Básico',
    description: 'Los protocolos paso a paso para hemorragias, quemaduras de 1er/2do/3er grado, obstrucción de vía aérea y picaduras siguen las directrices de resucitación y primeros auxilios 2020-2025.',
    link: 'https://www.globalfirstaidcentre.org/',
  },
  {
    title: 'Manejo Toxicológico de Envenenamientos por Fauna',
    organization: 'Red de Toxicología de América Latina (RETOX) & Directrices OMS para Mordeduras',
    badge: 'Toxicología Clínica',
    description: 'Tiempos de ventana para aplicación de sueros antiofídicos/antivenenos, contraindicaciones explícitas (prohibición de torniquetes e incisiones) y signos patognomónicos revisados según consensos toxicológicos.',
    link: 'https://www.who.int/health-topics/snakebite',
  },
  {
    title: 'Privacidad y Confidencialidad de Datos de Salud',
    organization: 'Estándares GDPR / HIPAA Health Privacy Compliance',
    badge: '100% On-Device / Sin Rastreo',
    description: 'Las imágenes y consultas médicas se analizan de manera efímera y se almacenan exclusivamente en el almacenamiento local del navegador del paciente, garantizando soberanía y secreto médico.',
  },
];
