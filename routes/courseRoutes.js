import express from "express";
import PDFDocument from "pdfkit";
import CertificateTemplate from "../models/CertificateTemplate.js";

const router = express.Router();

// Generate certificate PDF
router.get("/generate", async (req, res) => {
  const { username, course } = req.query;

  const template = await CertificateTemplate.findOne();

  if (!template) {
    return res.status(404).json({ message: "Certificate template not found" });
  }

  const doc = new PDFDocument({
    size: "A4",
    layout: "landscape",
  });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    "attachment; filename=certificate.pdf"
  );

  doc.pipe(res);

  doc.fontSize(30).text(template.title, { align: "center" }).moveDown(2);
  doc.fontSize(18).text(template.subtitle, { align: "center" }).moveDown(1);
  doc.fontSize(26).text(username, { align: "center" }).moveDown(1);
  doc
    .fontSize(18)
    .text(`${template.description} "${course}"`, { align: "center" })
    .moveDown(2);
  doc.fontSize(16).text(`Signed: ${template.signature}`, { align: "center" });

  doc.end();
});


export default router;
