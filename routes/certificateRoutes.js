import express from "express";
import PDFDocument from "pdfkit";

const router = express.Router();

router.get("/generate", async (req, res) => {
  const { username, course } = req.query;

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

  doc.fontSize(30).text("Certificate of Completion", { align: "center" });
  doc.moveDown(2);

  doc.fontSize(22).text(username, { align: "center" });
  doc.moveDown(1);

  doc.fontSize(18).text(`has successfully completed`, { align: "center" });
  doc.moveDown(1);

  doc.fontSize(20).text(course, { align: "center" });
  doc.moveDown(3);

  doc.fontSize(16).text("Authorized Signature", { align: "center" });

  doc.end();
});

export default router;
