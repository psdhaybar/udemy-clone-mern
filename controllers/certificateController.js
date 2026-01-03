const CertificateTemplate = require("../models/CertificateTemplate");

// create / update certificate template (ADMIN)
exports.saveTemplate = async (req, res) => {
  try {
    const template = await CertificateTemplate.findOneAndUpdate(
      {},
      req.body,
      { upsert: true, new: true }
    );
    res.json(template);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// get certificate template
exports.getTemplate = async (req, res) => {
  try {
    const template = await CertificateTemplate.findOne();
    res.json(template);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
