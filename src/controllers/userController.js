const { sendMailToAdmin } = require("../../utils/mailer");

exports.handleContact = async (req, res) => {
  try {
    const { firstName, lastName, email, service, details } = req.body;
    await sendMailToAdmin(firstName, lastName, email, service, details);
    res.status(200).json({
      success: true,
      message: "Contact form submitted successfully",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
