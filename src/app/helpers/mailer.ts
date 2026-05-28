import { config } from "@/config/envConfig";
import transporter from "../utils/transporter";
import { User } from "@/models/user.model";

const sendEmail = async ({ email, emailType, userId }: any) => {
  try {
    const token = Math.floor(100000 + Math.random() * 900000).toString();

    if (emailType === "VERIFY") {
      await User.findByIdAndUpdate(userId, {
        $set: {
          verifyToken: token,
          verifyTokenExpiry: Date.now() + 3600000,
        },
      });
    } else if (emailType === "RESET") {
      await User.findByIdAndUpdate(userId, {
        $set: {
          resetPasswordToken: token,
          resetPasswordTokenExpiry: Date.now() + 3600000,
        },
      });
    }

    const verifyEmailHtml = `<p> Click <a href="${config.DOMAIN}/verifyemail?token=${token}">here</a> to verify your email or copy and paste the link below in browser <br> ${config.DOMAIN}/verifyemail?token=${token}`;

    const resetPasswordHtml = `<p> Click <a href="${config.DOMAIN}/resetpassword?token=${token}">here</a> to reset your password or copy and paste the link below in browser <br> ${config.DOMAIN}/resetpassword?token=${token}`;
    const mailOptions = {
      from: `"NextAuth" <${config.SMTP_USER}>`,
      to: email,
      subject:
        emailType === "VERIFY" ? "Verify your email" : "Reset your password",
      html: emailType === "VERIFY" ? verifyEmailHtml : resetPasswordHtml,
    };

    const response = await transporter.sendMail(mailOptions);
    console.log(response);
  } catch (error) {
    console.log("Error while sending email: ", error);
  }
};

export default sendEmail;
