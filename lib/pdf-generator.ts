import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Extend jsPDF type to include autoTable
declare module 'jspdf' {
    interface jsPDF {
        autoTable: (options: any) => jsPDF;
    }
}

export const generateSupplierReport = (supplier: any) => {
    const doc = new jsPDF();

    // Header
    doc.setFillColor(30, 41, 59); // Dark blue header
    doc.rect(0, 0, 210, 40, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text('Fiche Fournisseur', 14, 25);
    doc.setFontSize(10);
    doc.text('QUALIPRO Solutions', 200, 25, { align: 'right' });

    // Supplier Details
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(16);
    doc.text(supplier.name, 14, 55);

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Catégorie: ${supplier.category}`, 14, 62);
    doc.text(`Contact: ${supplier.contact} (${supplier.email})`, 14, 68);
    doc.text(`Statut: ${supplier.status}`, 14, 74);

    // Performance Rating
    doc.setDrawColor(200);
    doc.line(14, 85, 196, 85);

    doc.setFontSize(14);
    doc.setTextColor(30, 41, 59);
    doc.text('Performance Qualité', 14, 95);

    const scoreColor = supplier.rating >= 4 ? [22, 163, 74] : [234, 179, 8];
    doc.setTextColor(scoreColor[0], scoreColor[1], scoreColor[2]);
    doc.setFontSize(24);
    doc.text(`${supplier.rating}/5`, 14, 108);

    // Certificates Table
    doc.setFontSize(14);
    doc.setTextColor(30, 41, 59);
    doc.text('Certifications & Habilitations', 14, 125);

    const certRows = supplier.certificates.length > 0
        ? supplier.certificates.map((c: string) => [c, 'Valide', '12/2025'])
        : [['Aucune certification', '-', '-']];

    autoTable(doc, {
        startY: 130,
        head: [['Certification', 'Statut', 'Expiration']],
        body: certRows,
        theme: 'striped',
        headStyles: { fillColor: [41, 128, 185] },
    });

    // Footer
    const pageCount = doc.internal.pages.length - 1;
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(`Généré le ${new Date().toLocaleDateString()} par Qualipro QMS`, 14, 290);
    doc.text(`Page 1 sur ${pageCount}`, 200, 290, { align: 'right' });

    doc.save(`Fiche_Fournisseur_${supplier.name.replace(/\s+/g, '_')}.pdf`);
};

export const generateAuditReport = (audit: any) => {
    const doc = new jsPDF();

    // Header
    doc.setFillColor(30, 41, 59);
    doc.rect(0, 0, 210, 40, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text('Rapport d\'Audit', 14, 25);
    doc.setFontSize(10);
    doc.text('QUALIPRO Solutions', 200, 25, { align: 'right' });

    // Audit Info
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(16);
    doc.text(audit.title, 14, 55);

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Type: ${audit.type}`, 14, 62);
    doc.text(`Référentiel: ${audit.standard}`, 14, 68);
    doc.text(`Auditeur: ${audit.auditor}`, 14, 74);
    doc.text(`Date: ${audit.date}`, 14, 80);

    // Status
    doc.setFontSize(14);
    doc.setTextColor(30, 41, 59);
    doc.text('Synthèse', 14, 95);

    const statusColor = audit.status === 'Clôturé' ? [22, 163, 74] : [59, 130, 246];
    doc.setTextColor(statusColor[0], statusColor[1], statusColor[2]);
    doc.setFontSize(12);
    doc.text(`Statut: ${audit.status}`, 14, 105);

    // Findings Table
    const findingsData = [
        ['Non-conformités Mineures', audit.findings.minor],
        ['Non-conformités Majeures', audit.findings.major],
        ['Total Constats', audit.findings.minor + audit.findings.major]
    ];

    autoTable(doc, {
        startY: 115,
        head: [['Type de Constat', 'Nombre']],
        body: findingsData,
        theme: 'grid',
        headStyles: { fillColor: [41, 128, 185] },
    });

    // Footer
    const pageCount = doc.internal.pages.length - 1;
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(`Généré le ${new Date().toLocaleDateString()}`, 14, 280);
    doc.text(`Audit ID: ${audit.id}`, 200, 280, { align: 'right' });

    doc.save(`Rapport_Audit_${audit.id}.pdf`);
};

export const generateActionReport = (action: any) => {
    const doc = new jsPDF();

    // Header
    doc.setFillColor(30, 41, 59);
    doc.rect(0, 0, 210, 40, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text('Fiche d\'Action', 14, 25);
    doc.setFontSize(10);
    doc.text('QUALIPRO Solutions', 200, 25, { align: 'right' });

    // Action Details
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(16);
    doc.text(`Action: ${action.id}`, 14, 55);

    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Source: ${action.source}`, 14, 65);
    doc.text(`Type: ${action.type}`, 14, 72);
    doc.text(`Responsable: ${action.assignee}`, 14, 79);
    doc.text(`Échéance: ${action.dueDate}`, 14, 86);

    // Status Box
    const statusColor = action.status === 'Terminée' ? [34, 197, 94] :
        action.status === 'Retard' ? [239, 68, 68] : [59, 130, 246];

    doc.setFillColor(statusColor[0], statusColor[1], statusColor[2]);
    doc.roundedRect(140, 50, 50, 20, 3, 3, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.text(action.status, 165, 63, { align: 'center' });

    // Description
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(14);
    doc.text('Description', 14, 105);

    doc.setTextColor(80);
    doc.setFontSize(11);
    const splitDesc = doc.splitTextToSize(action.description, 180);
    doc.text(splitDesc, 14, 115);

    // Progress Bar Visualization in PDF
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(14);
    doc.text(`Progression: ${action.progress}%`, 14, 140);

    // Background bar
    doc.setFillColor(229, 231, 235);
    doc.rect(14, 145, 180, 10, 'F');
    // Fill bar
    doc.setFillColor(statusColor[0], statusColor[1], statusColor[2]);
    doc.rect(14, 145, 180 * (action.progress / 100), 10, 'F');

    // Footer
    const pageCount = doc.internal.pages.length - 1;
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(`Généré le ${new Date().toLocaleDateString()}`, 14, 280);
    doc.text(`Action ID: ${action.id}`, 200, 280, { align: 'right' });

    doc.save(`Fiche_Action_${action.id}.pdf`);
};
