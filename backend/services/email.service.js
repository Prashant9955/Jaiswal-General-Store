const nodemailer = require('nodemailer');



const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type:'OAUTH2',
    user: process.env.GOOGLE_USER,
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    refreshToken: process.env.GOOGLE_REFRESH_TOKEN
  }
})

transporter.verify((error,success) => {
  
  if(error){console.log('Error occured while sending email', error);}else {console.log("Email sent successfully");

  }
});

const sendEmail = async (to, subject, text, html)  => {
 try{
  const info = await transporter.sendMail({
    from:`"your Name" <${process.env.GOOGLE_USER}>` ,
     to,
     subject,
     text,
     html
  });
  
 console.log("Message sent:  %s", info.messageId);
 console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info))
}catch(error)
{console.error('Error occured while sending email', error)};

 };


module.exports = sendEmail 