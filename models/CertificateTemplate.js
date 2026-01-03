import mongoose from "mongoose";

const CertificateTemplateSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: "Certificate of Completion",
    },
    subtitle: {
      type: String,
      default: "This certifies that",
    },
    description: {
      type: String,
      default: "has successfully completed the course",
    },
    signature: {
      type: String,
      default: "Instructor",
    },
  },
  { timestamps: true }
);

const CertificateTemplate = mongoose.model(
  "CertificateTemplate",
  CertificateTemplateSchema
);

export default CertificateTemplate;
