import { jsPDF } from 'jspdf';

/**
 * Simulates a file download for the demo using real PDF generation.
 * @param {string} fileName - Name of the file to download
 * @param {string} title - Optional title inside the PDF
 * @param {string} body - Optional body text inside the PDF
 */
export const downloadReport = (fileName, title = "Medical Report", body = "This is a certified medical document from Sanjeevani Hospital.") => {
    try {
        const doc = new jsPDF();

        // Header
        doc.setFontSize(22);
        doc.setTextColor(2, 132, 199); // Brand Blue
        doc.text("Sanjeevani Hospital", 20, 20);

        doc.setFontSize(12);
        doc.setTextColor(100);
        doc.text("Excellence in Healthcare", 20, 28);

        doc.setLineWidth(0.5);
        doc.setDrawColor(200);
        doc.line(20, 32, 190, 32);

        // Content
        doc.setFontSize(16);
        doc.setTextColor(0);
        doc.text(title, 20, 50);

        doc.setFontSize(12);
        doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 60);
        doc.text(`File ID: #${Math.floor(Math.random() * 10000)}`, 150, 60);

        doc.setFontSize(11);
        doc.setTextColor(50);
        const splitText = doc.splitTextToSize(body, 170);
        doc.text(splitText, 20, 80);

        // Footer
        doc.setFontSize(10);
        doc.setTextColor(150);
        doc.text("Authorized Signature: ____________________", 20, 250);
        doc.text("This document is digitally generated.", 20, 280);

        // Save
        doc.save(fileName);
        // alert(`Downloading ${fileName}...`); // Optional: user might not need alert if browser shows it
    } catch (err) {
        console.error("PDF Generation Error:", err);
        alert("Failed to generate PDF. Please try again.");
    }
};
