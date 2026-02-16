import GoTrue from "gotrue-js";

const auth = new GoTrue({
  APIUrl: "https://blackv-blog.netlify.app/.netlify/identity",
  audience: "",
  setCookie: false,
});

document.getElementById("resetBtn").addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const newPassword = document.getElementById("newPassword").value;

  // إرسال طلب إعادة تعيين كلمة السر
  auth.requestPasswordRecovery(email)
    .then(() => {
      alert("تم إرسال رابط إعادة تعيين كلمة السر إلى بريدك الإلكتروني");
    })
    .catch(error => {
      console.error("خطأ:", error);
      alert("حدث خطأ أثناء إرسال رابط إعادة التعيين");
    });

  // بعد ما المستخدم يفتح الرابط من الإيميل ويجيب الـ token
  // تقدر تستخدم الكود ده لتعيين كلمة السر الجديدة:
  /*
  auth.recover(token, newPassword)
    .then(response => {
      console.log("تم تعيين كلمة السر الجديدة", response);
      alert("تم تعيين كلمة السر بنجاح!");
    })
    .catch(error => {
      console.error("خطأ:", error);
      alert("حدث خطأ أثناء تعيين كلمة السر");
    });
  */
});