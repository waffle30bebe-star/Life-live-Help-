import { jsPDF } from 'jspdf';
import { AnalysisResult, ClinicalHistoryRecord, EmergencyMedicalProfile, Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

// Helper to get triage badge colors
function getTriageColor(level?: string): [number, number, number] {
  switch (level) {
    case 'EMERGENCY':
      return [220, 38, 38]; // Red #dc2626
    case 'URGENT':
      return [234, 88, 12]; // Orange #ea580c
    case 'MODERATE':
      return [202, 138, 4]; // Amber #ca8a04
    default:
      return [22, 163, 74]; // Emerald Green #16a34a
  }
}

function getTriageLabel(level?: string, lang: Language = 'es'): string {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.es;
  switch (level) {
    case 'EMERGENCY':
      return t.triageEmergency || 'EMERGENCIA (NIVEL I)';
    case 'URGENT':
      return t.triageUrgent || 'URGENCIA (NIVEL II)';
    case 'MODERATE':
      return t.triageModerate || 'MODERADO (NIVEL III)';
    default:
      return t.triageHomecare || 'LEVE / CUIDADO EN CASA';
  }
}

/**
 * Generates an official, structured full clinical triage dossier PDF containing
 * all registered triages, patient medical ID, and emergency handover data.
 */
export async function exportFullClinicalDossierPDF(
  records: ClinicalHistoryRecord[],
  lang: Language = 'es',
  medicalProfile?: EmergencyMedicalProfile | null
): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 14;

  const t = TRANSLATIONS[lang] || TRANSLATIONS.es;

  // Retrieve saved profile if not explicitly passed
  let patientProfile = medicalProfile;
  if (!patientProfile) {
    try {
      const saved = localStorage.getItem('life_live_emergency_medical_id_v1');
      if (saved) patientProfile = JSON.parse(saved);
    } catch {
      // ignore
    }
  }

  // 1. Header Banner (Dark Navy Medical Blue)
  doc.setFillColor(15, 23, 42); // #0f172a
  doc.rect(0, 0, pageWidth, 30, 'F');

  // Red Emergency Cross Icon Badge
  doc.setFillColor(220, 38, 38);
  doc.roundedRect(margin, 7, 16, 16, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('+', margin + 5.5, 18.5);

  // Header Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(255, 255, 255);
  doc.text('EXPEDIENTE CLÍNICO DE TRIAJES Y EMERGENCIAS', margin + 20, 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.text('LIFE LIVE HELP • DOCUMENTO OFICIAL PARA SERVICIOS DE SALUD, URGENCIAS Y RESCATE', margin + 20, 18);
  doc.text(`Fecha de Emisión: ${new Date().toLocaleString()} | Folio: LLH-${Date.now().toString().slice(-8)}`, margin + 20, 23);

  y = 36;

  // 2. Patient Identification & Emergency Medical Card
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 26, 2, 2, 'FD');

  doc.setFillColor(224, 231, 255);
  doc.roundedRect(margin, y, contentWidth, 6, 2, 2, 'F');
  doc.setTextColor(30, 58, 138);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('1. DATOS DE IDENTIFICACIÓN DEL PACIENTE Y ANTECEDENTES CRÍTICOS', margin + 3, y + 4.2);

  doc.setTextColor(30, 41, 59);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);

  const pName = patientProfile?.fullName || 'Paciente No Registrado';
  const pAge = patientProfile?.age ? `${patientProfile.age} años` : 'No especificada';
  const pBlood = patientProfile?.bloodType || 'Desconocido';
  const pAllergies = patientProfile?.allergies || 'Ninguna conocida';
  const pConditions = patientProfile?.chronicConditions || 'Ninguna reportada';
  const pMeds = patientProfile?.currentMedications || 'Sin medicación activa';
  const pContact = patientProfile?.emergencyContactName
    ? `${patientProfile.emergencyContactName} (${patientProfile.emergencyContactRelation || 'Familiar'} - Tel: ${patientProfile.emergencyContactPhone || 'N/A'})`
    : 'No especificado';

  doc.text(`Nombre: ${pName}`, margin + 3, y + 11);
  doc.text(`Edad: ${pAge}`, margin + 70, y + 11);
  doc.text(`Grupo Sanguíneo: ${pBlood}`, margin + 120, y + 11);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(71, 85, 105);

  // Allergies highlighted
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(185, 28, 28);
  doc.text(`Alergias Críticas: ${pAllergies}`, margin + 3, y + 16);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(51, 65, 85);
  doc.text(`Condiciones Crónicas: ${pConditions}`, margin + 70, y + 16);
  doc.text(`Medicación Habitual: ${pMeds}`, margin + 3, y + 21);
  doc.text(`Contacto Emergencia: ${pContact}`, margin + 70, y + 21);

  y += 30;

  // 3. Triage Executive Stats Matrix
  const total = records.length;
  const emergencyCount = records.filter(r => r.triageLevel === 'EMERGENCY').length;
  const urgentCount = records.filter(r => r.triageLevel === 'URGENT').length;
  const moderateCount = records.filter(r => r.triageLevel === 'MODERATE').length;
  const mildCount = records.filter(r => r.triageLevel === 'MILD_HOMECARE' || !r.triageLevel).length;

  doc.setFillColor(241, 245, 249);
  doc.roundedRect(margin, y, contentWidth, 12, 2, 2, 'F');
  
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text(`RESUMEN ESTADÍSTICO DE CASOS (${total} REGISTROS):`, margin + 3, y + 4.5);

  // Mini Badges
  let badgeX = margin + 3;
  const renderStatBadge = (label: string, count: number, rgb: [number, number, number]) => {
    doc.setFillColor(rgb[0], rgb[1], rgb[2]);
    doc.roundedRect(badgeX, y + 6.5, 38, 4.5, 1, 1, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.text(`${label}: ${count}`, badgeX + 19, y + 9.7, { align: 'center' });
    badgeX += 41;
  };

  renderStatBadge('EMERGENCIAS', emergencyCount, [220, 38, 38]);
  renderStatBadge('URGENCIAS', urgentCount, [234, 88, 12]);
  renderStatBadge('MODERADOS', moderateCount, [202, 138, 4]);
  renderStatBadge('LEVES / CASA', mildCount, [22, 163, 74]);

  y += 16;

  // 4. Chronological Incident Matrix (Table of consultations)
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(margin, y, contentWidth, 6, 1, 1, 'F');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('2. CRONOLOGÍA DETALLADA DE TRIAJES Y EVENTOS CLÍNICOS', margin + 3, y + 4.2);

  y += 9;

  // Check if no records
  if (records.length === 0) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text('No existen eventos clínicos registrados en este expediente.', margin + 3, y + 5);
    y += 12;
  } else {
    // Render each record in structured format
    records.forEach((rec, idx) => {
      // Calculate required height for this record
      const fullRes = rec.fullResult;
      const estimatedHeight = fullRes ? 65 : 35;

      // Page break check
      if (y + estimatedHeight > pageHeight - 25) {
        doc.addPage();
        y = 16;

        // Subheader on new page
        doc.setFillColor(15, 23, 42);
        doc.rect(0, 0, pageWidth, 12, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.text(`EXPEDIENTE CLÍNICO DE TRIAJES - PACIENTE: ${pName.toUpperCase()} (CONTINUACIÓN)`, margin, 8);
        y = 18;
      }

      // Record Card Container
      const color = getTriageColor(rec.triageLevel);
      doc.setDrawColor(226, 232, 240);
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(margin, y, contentWidth, estimatedHeight, 2, 2, 'FD');

      // Left Accent Border for Triage Level
      doc.setFillColor(color[0], color[1], color[2]);
      doc.roundedRect(margin, y, 2.5, estimatedHeight, 1, 1, 'F');

      // Record Header Line
      doc.setFillColor(248, 250, 252);
      doc.roundedRect(margin + 2.5, y, contentWidth - 2.5, 6, 0, 0, 'F');

      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.text(`CASO #${idx + 1} • ${rec.dateFormatted || rec.timestamp}`, margin + 5, y + 4.2);

      // Triage Badge on Right
      const levelLabel = getTriageLabel(rec.triageLevel, lang);
      doc.setFillColor(color[0], color[1], color[2]);
      doc.roundedRect(pageWidth - margin - 48, y + 1, 45, 4, 1, 1, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6);
      doc.text(levelLabel, pageWidth - margin - 25.5, y + 3.8, { align: 'center' });

      let innerY = y + 9;

      // Type & Title
      doc.setTextColor(30, 41, 59);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      const titleLine = `Motivo / Consulta: ${rec.title}`;
      doc.text(titleLine, margin + 5, innerY);
      innerY += 4;

      // Suspected cause and summary
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(51, 65, 85);

      if (rec.suspectedCause) {
        doc.setFont('helvetica', 'bold');
        doc.text(`Sospecha Clínica: ${rec.suspectedCause}`, margin + 5, innerY);
        doc.setFont('helvetica', 'normal');
        innerY += 3.8;
      }

      const sumLines = doc.splitTextToSize(`Resumen: ${rec.summary}`, contentWidth - 10);
      doc.text(sumLines.slice(0, 2), margin + 5, innerY);
      innerY += Math.min(sumLines.length, 2) * 3.4 + 1;

      // Patient profile context at time of triage
      if (fullRes?.patientProfile) {
        const pf = fullRes.patientProfile;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(6.5);
        doc.setTextColor(71, 85, 105);
        doc.text(
          `Parámetros: Localización: ${pf.bodyLocation || 'N/A'} | Dolor: ${pf.painScore ?? 'N/A'}/10 | Evolución: ${pf.timeElapsedHours ? `${pf.timeElapsedHours}h` : '<2h'} | Fiebre: ${pf.feverReported ? 'Sí' : 'No'} | Dif. Resp: ${pf.breathingDifficulty ? 'Sí' : 'No'}`,
          margin + 5,
          innerY
        );
        innerY += 3.8;
      }

      // Fauna Toxicology Box if present
      if (fullRes?.isFaunaSuspected && fullRes.faunaOrientation) {
        const fo = fullRes.faunaOrientation;
        doc.setFillColor(254, 243, 199);
        doc.roundedRect(margin + 4, innerY, contentWidth - 8, 8, 1, 1, 'F');
        doc.setTextColor(146, 64, 14);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(6.5);
        doc.text(`ALERTA TOXICOLÓGICA (${fo.category.toUpperCase()} - ${fo.riskLevel}): ${fo.possibleSpecies.join(', ')}`, margin + 6, innerY + 3);
        doc.setFont('helvetica', 'normal');
        doc.text(`Antídoto / Ventana: ${fo.antivenomRecommendation}`, margin + 6, innerY + 6.2);
        innerY += 10;
      }

      // First Aid Steps Highlights
      if (fullRes?.firstAidSteps && fullRes.firstAidSteps.length > 0) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(6.5);
        doc.setTextColor(22, 101, 52);
        const stepsPreview = fullRes.firstAidSteps
          .slice(0, 2)
          .map(s => `${s.step}. ${s.title}`)
          .join(' | ');
        doc.text(`Primeros Auxilios Aplicados: ${stepsPreview}`, margin + 5, innerY);
        innerY += 3.5;
      }

      // Contraindications Warning
      if (fullRes?.contraindications && fullRes.contraindications.length > 0) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(6.5);
        doc.setTextColor(185, 28, 28);
        const contra = fullRes.contraindications.slice(0, 2).join(' • ');
        doc.text(`Contraindicaciones Críticas: ${contra}`, margin + 5, innerY);
        innerY += 3.5;
      }

      // Doctor Questions
      if (fullRes?.questionsForDoctor && fullRes.questionsForDoctor.length > 0) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(6.5);
        doc.setTextColor(67, 56, 202);
        doc.text(`Preguntas Prioritarias para Médico: ${fullRes.questionsForDoctor[0]}`, margin + 5, innerY);
      }

      y += estimatedHeight + 4;
    });
  }

  // 5. Paramedic / Doctor Handover Signature Box (At the end)
  if (y + 35 > pageHeight - 20) {
    doc.addPage();
    y = 20;
  }

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 24, 2, 2, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('3. ACTA DE ENTREGA / RECEPCIÓN MÉDICA (HANDOVER PROTOCOL)', margin + 3, y + 4.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(71, 85, 105);

  doc.text('Personal Revisor / Médico Receptor: ___________________________', margin + 3, y + 11);
  doc.text('Unidad Móvil / Hospital: ___________________________', margin + 95, y + 11);

  doc.text('Hora de Transferencia: ____:____ hrs', margin + 3, y + 18);
  doc.text('Firma / Sello Profesional: ___________________________', margin + 95, y + 18);

  y += 28;

  // 6. Medical Legal Disclaimer & Footers on all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);

    // Bottom Separator
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);

    // Legal & Page Numbers
    doc.setTextColor(148, 163, 184);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.text(
      'Documento médico asistencial generado por Life Live Help PWA. Información de soporte de primeros auxilios sujeta a examen físico presencial.',
      margin,
      pageHeight - 8
    );
    doc.text(`Página ${i} de ${totalPages}`, pageWidth - margin - 18, pageHeight - 8);
  }

  // Save the File
  const safeName = (patientProfile?.fullName || 'Paciente').replace(/[^a-zA-Z0-9]/g, '_');
  const fileName = `Expediente_Clinico_Triajes_${safeName}_${new Date().toISOString().slice(0, 10)}.pdf`;
  doc.save(fileName);
}

/**
 * Generates an individual, structured medical PDF report for a single triage incident.
 */
export async function generateMedicalPdfReport(
  result: AnalysisResult,
  lang: Language = 'es',
  medicalProfile?: EmergencyMedicalProfile | null
): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const t = TRANSLATIONS[lang] || TRANSLATIONS.es;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  // 1. Header Banner
  doc.setFillColor(15, 23, 42); // #0f172a
  doc.rect(0, 0, pageWidth, 28, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('LIFE LIVE HELP', margin, 12);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184);
  doc.text(`${t.appName} • ${t.appTagline}`, margin, 18);
  doc.text(`ID: ${result.id.slice(0, 14)} | ${new Date(result.timestamp).toLocaleString()}`, margin, 23);

  // Status Badge in Top Right
  const badgeColor = getTriageColor(result.triageLevel);
  const badgeText = getTriageLabel(result.triageLevel, lang);

  doc.setFillColor(badgeColor[0], badgeColor[1], badgeColor[2]);
  doc.roundedRect(pageWidth - margin - 65, 8, 65, 12, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(badgeText, pageWidth - margin - 32.5, 15.5, { align: 'center' });

  y = 35;

  // 2. Mandatory Medical Disclaimer Box
  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(252, 165, 165);
  doc.roundedRect(margin, y, contentWidth, 14, 2, 2, 'FD');

  doc.setTextColor(153, 27, 27);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('AVISO MÉDICO LEGAL OBLIGATORIO:', margin + 3, y + 4.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  const disclaimerLines = doc.splitTextToSize(
    result.disclaimer || t.disclaimerBanner,
    contentWidth - 6
  );
  doc.text(disclaimerLines, margin + 3, y + 8.5);

  y += 18;

  // 3. Patient & Injury Context Grid
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, 22, 2, 2, 'FD');

  doc.setTextColor(30, 41, 59);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('DATOS DEL REPORTE / PACIENTE:', margin + 3, y + 5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);

  const pProfile = result.patientProfile;
  const col1 = margin + 3;
  const col2 = margin + 55;
  const col3 = margin + 115;

  doc.text(`Ubicación: ${pProfile?.bodyLocation || 'No especificada'}`, col1, y + 11);
  doc.text(`Grupo de edad: ${pProfile?.ageGroup || 'Adulto'}`, col1, y + 16);

  doc.text(`Tiempo transcurrido: ${pProfile?.timeElapsedHours ? `${pProfile.timeElapsedHours} h` : '< 2 h'}`, col2, y + 11);
  doc.text(`Nivel de dolor: ${pProfile?.painScore !== undefined ? `${pProfile.painScore}/10` : 'N/A'}`, col2, y + 16);

  doc.text(`Alergias: ${pProfile?.knownAllergies || 'Ninguna conocida'}`, col3, y + 11);
  doc.text(`Fiebre / Dificultad Resp: ${pProfile?.feverReported ? 'Fiebre' : 'No'} / ${pProfile?.breathingDifficulty ? 'Disnea' : 'No'}`, col3, y + 16);

  y += 26;

  // 4. Clinical Findings & Suspected Condition
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(margin, y, contentWidth, 6, 1, 1, 'F');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text(`1. ${t.suspectedCondition.toUpperCase()}`, margin + 3, y + 4.5);
  y += 8;

  doc.setTextColor(30, 41, 59);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(`Diagnóstico de sospecha: ${result.suspectedCause}`, margin + 3, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(51, 65, 85);
  const visualLines = doc.splitTextToSize(`Hallazgos visuales: ${result.visualAssessment}`, contentWidth - 6);
  doc.text(visualLines, margin + 3, y);
  y += visualLines.length * 3.6 + 4;

  // 5. Fauna Assessment (If applicable)
  if (result.isFaunaSuspected && result.faunaOrientation) {
    const fauna = result.faunaOrientation;
    doc.setFillColor(254, 243, 199); // Yellow box
    doc.setDrawColor(245, 158, 11);
    doc.roundedRect(margin, y, contentWidth, 24, 2, 2, 'FD');

    doc.setTextColor(146, 64, 14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text(`ALERTA TOXICOLÓGICA: ${fauna.category.toUpperCase()} (${fauna.riskLevel})`, margin + 3, y + 5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(120, 53, 15);
    doc.text(`Especies compatibles: ${fauna.possibleSpecies.join(', ')}`, margin + 3, y + 10);
    doc.text(`Ventana antídoto / indicación: ${fauna.antivenomRecommendation}`, margin + 3, y + 15);
    doc.text(`Advertencia clave: ${fauna.keyWarning}`, margin + 3, y + 20);

    y += 28;
  }

  // 6. Dynamic Questionnaire Answers (if any)
  if (result.followupAnswers && Object.keys(result.followupAnswers).length > 0) {
    doc.setFillColor(241, 245, 249);
    doc.roundedRect(margin, y, contentWidth, 6, 1, 1, 'F');
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text(`2. ${t.dynamicQuestionsTitle.toUpperCase()}`, margin + 3, y + 4.5);
    y += 8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(51, 65, 85);

    Object.entries(result.followupAnswers).forEach(([k, v]) => {
      const qObj = result.dynamicQuestions?.find((q) => q.id === k);
      const qText = qObj ? qObj.question : k;
      const ansText = typeof v === 'boolean' ? (v ? 'Sí' : 'No') : String(v);
      const line = `• ${qText}: ${ansText}`;
      const splitLine = doc.splitTextToSize(line, contentWidth - 6);
      doc.text(splitLine, margin + 3, y);
      y += splitLine.length * 3.6;
    });

    if (result.reassessedNotes) {
      doc.setFont('helvetica', 'italic');
      doc.text(`Reevaluación: ${result.reassessedNotes}`, margin + 3, y + 2);
      y += 6;
    }
    y += 4;
  }

  // Check if we need page 2
  if (y > 215) {
    doc.addPage();
    y = 16;
  }

  // 7. First Aid Actions Taken & Prescribed
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(margin, y, contentWidth, 6, 1, 1, 'F');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text(`3. ${t.firstAidProtocol.toUpperCase()}`, margin + 3, y + 4.5);
  y += 9;

  result.firstAidSteps.forEach((step) => {
    doc.setTextColor(30, 41, 59);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.text(`${step.step}. ${step.title}`, margin + 3, y);
    y += 4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(71, 85, 105);
    const detailLines = doc.splitTextToSize(step.detail, contentWidth - 8);
    doc.text(detailLines, margin + 6, y);
    y += detailLines.length * 3.4 + 2;
  });

  // 8. Contraindications & Doctor Questions
  if (y > 225) {
    doc.addPage();
    y = 16;
  }

  doc.setFillColor(254, 226, 226);
  doc.roundedRect(margin, y, contentWidth / 2 - 2, 28, 2, 2, 'F');
  doc.setTextColor(185, 28, 28);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('CONTRAINDICACIONES (NO HACER):', margin + 3, y + 5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  let contraY = y + 9;
  result.contraindications.slice(0, 4).forEach((c) => {
    const lines = doc.splitTextToSize(`• ${c}`, contentWidth / 2 - 8);
    doc.text(lines, margin + 3, contraY);
    contraY += lines.length * 3.2;
  });

  const rightColX = margin + contentWidth / 2 + 2;
  doc.setFillColor(238, 242, 255);
  doc.roundedRect(rightColX, y, contentWidth / 2 - 2, 28, 2, 2, 'F');
  doc.setTextColor(67, 56, 202);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('PREGUNTAS PARA EL MÉDICO:', rightColX + 3, y + 5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  let docQY = y + 9;
  result.questionsForDoctor.slice(0, 3).forEach((q) => {
    const lines = doc.splitTextToSize(`• ${q}`, contentWidth / 2 - 8);
    doc.text(lines, rightColX + 3, docQY);
    docQY += lines.length * 3.2;
  });

  y += 32;

  // Header and Footer for all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(203, 213, 225);
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);
    doc.setTextColor(148, 163, 184);
    doc.setFontSize(7);
    doc.text('Life Live Help PWA • Reporte de Soporte Clínico de Primeros Auxilios • No reemplaza el examen físico médico.', margin, pageHeight - 8);
    doc.text(`Página ${i} de ${totalPages}`, pageWidth - margin - 18, pageHeight - 8);
  }

  // Save the PDF file
  const fileName = `LifeLiveHelp_Triage_${result.id.slice(0, 8)}_${new Date().toISOString().slice(0, 10)}.pdf`;
  doc.save(fileName);
}

/**
 * Generates a structured PDF for a Life Helper AI Chat consultation record.
 */
export async function generateChatConsultationPdf(
  record: ClinicalHistoryRecord,
  lang: Language = 'es'
): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  // Header
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 26, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('LIFE LIVE HELP - CONSULTA MÉDICA VIRTUAL', margin, 12);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text(`ID: ${record.id} | Fecha: ${record.dateFormatted || record.timestamp}`, margin, 18);

  y = 34;

  // Query Box
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(margin, y, contentWidth, 18, 2, 2, 'F');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('CONSULTA DEL PACIENTE / SÍNTOMAS REPORTADOS:', margin + 3, y + 5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(51, 65, 85);
  const qLines = doc.splitTextToSize(record.chatQuery || record.title, contentWidth - 6);
  doc.text(qLines, margin + 3, y + 10);

  y += 24;

  // Response Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, 180, 2, 2, 'FD');

  doc.setTextColor(22, 101, 52);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('ORIENTACIÓN Y RECOMENDACIONES CLÍNICAS DE PRIMEROS AUXILIOS:', margin + 3, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(30, 41, 59);

  const rawResp = record.chatResponse || record.summary;
  const respLines = doc.splitTextToSize(rawResp, contentWidth - 8);

  let respY = y + 12;
  respLines.forEach((line: string) => {
    if (respY > pageHeight - 20) {
      doc.addPage();
      respY = 20;
    }
    doc.text(line, margin + 4, respY);
    respY += 4;
  });

  // Footer on all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(203, 213, 225);
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);
    doc.setTextColor(148, 163, 184);
    doc.setFontSize(7);
    doc.text('Life Live Help PWA • Orientación clínica informativa • Ante emergencia vital llame al 911/112/192.', margin, pageHeight - 8);
    doc.text(`Página ${i} de ${totalPages}`, pageWidth - margin - 18, pageHeight - 8);
  }

  const fileName = `Consulta_LifeHelper_${record.id.slice(0, 8)}_${new Date().toISOString().slice(0, 10)}.pdf`;
  doc.save(fileName);
}

/**
 * Generates an official Paramedic / Pre-hospital Handover PDF (ATMIST / ISBAR format)
 */
export async function generateHandoverPdf(data: {
  patientName: string;
  patientAge: string;
  chiefComplaint: string;
  timeElapsed: string;
  allergies: string;
  medications: string;
  actionsTaken: string;
  vitalSigns: string;
}): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  // Header
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 28, 'F');

  doc.setFillColor(220, 38, 38);
  doc.roundedRect(margin, 6, 16, 16, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('+', margin + 5.5, 17.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(255, 255, 255);
  doc.text('REPORTE PRE-HOSPITALARIO (HANDOVER MÉDICO)', margin + 20, 14);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.text(`LIFE LIVE HELP • FICHA DE TRASPASO A SERVICIOS DE EMERGENCIA | ${new Date().toLocaleString()}`, margin + 20, 21);

  y = 35;

  // Patient Banner
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 24, 2, 2, 'FD');

  doc.setTextColor(30, 41, 59);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('1. IDENTIFICACIÓN Y TIEMPO DE EVOLUCIÓN (ATMIST - A & T)', margin + 4, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`Paciente: ${data.patientName || 'No especificado'}`, margin + 4, y + 13);
  doc.text(`Edad: ${data.patientAge ? `${data.patientAge} años` : 'Desconocida'}`, margin + 80, y + 13);
  doc.text(`Tiempo de Evolución: ${data.timeElapsed || 'Reciente'}`, margin + 4, y + 19);

  y += 28;

  // Chief complaint & Mechanism
  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(252, 165, 165);
  doc.roundedRect(margin, y, contentWidth, 24, 2, 2, 'FD');

  doc.setTextColor(153, 27, 27);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('2. MOTIVO PRINCIPAL DE CONSULTA / LESIÓN SOSPECHADA (M & I)', margin + 4, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(69, 10, 10);
  const complaintLines = doc.splitTextToSize(data.chiefComplaint, contentWidth - 8);
  doc.text(complaintLines, margin + 4, y + 13);

  y += 28;

  // Signs & Vitals
  doc.setFillColor(241, 245, 249);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 22, 2, 2, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('3. ESTADO CLÍNICO Y SIGNOS VITALES OBSERVADOS (S)', margin + 4, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(51, 65, 85);
  const vitalsLines = doc.splitTextToSize(data.vitalSigns, contentWidth - 8);
  doc.text(vitalsLines, margin + 4, y + 13);

  y += 26;

  // First Aid Actions Taken
  doc.setFillColor(240, 253, 244);
  doc.setDrawColor(187, 247, 208);
  doc.roundedRect(margin, y, contentWidth, 24, 2, 2, 'FD');

  doc.setTextColor(22, 101, 52);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('4. PRIMEROS AUXILIOS Y MANIOBRAS APLICADAS (T - TREATMENT)', margin + 4, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(20, 83, 45);
  const actionsLines = doc.splitTextToSize(data.actionsTaken, contentWidth - 8);
  doc.text(actionsLines, margin + 4, y + 13);

  y += 28;

  // Background / Allergies & Meds
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 24, 2, 2, 'FD');

  doc.setTextColor(30, 41, 59);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('5. ANTECEDENTES RELEVANTES Y ALERGIAS', margin + 4, y + 6);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(185, 28, 28);
  doc.text(`Alergias Conocidas: ${data.allergies}`, margin + 4, y + 13);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(51, 65, 85);
  doc.text(`Medicación Habitual: ${data.medications}`, margin + 4, y + 19);

  y += 30;

  // Transfer & Signature
  doc.setFillColor(241, 245, 249);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 28, 2, 2, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('ACTA DE RECEPCIÓN DEL SERVICIO DE EMERGENCIAS / TRIAJE:', margin + 4, y + 5.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(71, 85, 105);
  doc.text('Receptor / Médico a Cargo: ___________________________', margin + 4, y + 13);
  doc.text('Móvil / Ambulancia Nº: ___________________________', margin + 100, y + 13);
  doc.text('Hora de Llegada / Traspaso: ____:____ hrs', margin + 4, y + 21);
  doc.text('Firma / Sello: ___________________________', margin + 100, y + 21);

  // Footer
  doc.setDrawColor(203, 213, 225);
  doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);
  doc.setTextColor(148, 163, 184);
  doc.setFontSize(7);
  doc.text('Life Live Help PWA • Reporte de Traspaso Pre-hospitalario estructurado para Servicios de Urgencias y Rescate.', margin, pageHeight - 8);
  doc.text('Página 1 de 1', pageWidth - margin - 18, pageHeight - 8);

  const safePatient = (data.patientName || 'Paciente').replace(/[^a-zA-Z0-9]/g, '_');
  const fileName = `Handover_Paramedico_${safePatient}_${new Date().toISOString().slice(0, 10)}.pdf`;
  doc.save(fileName);
}
