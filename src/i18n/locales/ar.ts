const ar = {
  brand: "Cirvo",
  login: "تسجيل الدخول",
  logout: "تسجيل الخروج",
  email: "البريد الإلكتروني",
  password: "كلمة المرور",
  signIn: "تسجيل الدخول إلى حسابك",
  loginDescription: "أدخل بياناتك للوصول إلى مكتبك الافتراضي.",
  emailPlaceholder: "name@example.com",
  passwordPlaceholder: "أدخل كلمة المرور",
  forgotPassword: "هل نسيت كلمة المرور؟",
  demoNotice:
    "الوضع التجريبي: استخدم أي بريد إلكتروني صحيح وكلمة مرور من 6 أحرف على الأقل.",
  dashboard: "لوحة التحكم",
  meetings: "الاجتماعات",
  employees: "الموظفون",
  workspace: "مساحة العمل",
  settings: "الإعدادات",
  welcome: "مرحباً بعودتك",
  dashboardSubtitle: "إليك نظرة عامة على مكتبك الافتراضي.",
  activeMembers: "الأعضاء النشطون",
  upcomingMeetings: "الاجتماعات القادمة",
  workspaceUsage: "استخدام مساحة العمل",
  recentActivity: "النشاط الأخير",
  activityOne: "تم تحديث مساحة العمل.",
  activityTwo: "تم تحديد موعد اجتماع جديد.",
  activityThree: "ملف فريقك محدث.",
  overview: "نظرة عامة",
  comingSoon: "هذا القسم جاهز للتطوير لاحقاً.",
  forgotPasswordTitle: "إعادة تعيين كلمة المرور",
  forgotPasswordDescription:
    "ستتوفر استعادة كلمة المرور عند ربط نظام المصادقة.",
  backToDashboard: "العودة إلى لوحة التحكم",
  backToLogin: "العودة إلى تسجيل الدخول",
  notFoundTitle: "الصفحة غير موجودة",
  notFoundDescription: "الصفحة التي تبحث عنها غير موجودة.",
  languageToggle: "English",
  invalidEmail: "يرجى إدخال بريد إلكتروني صحيح.",
  invalidPassword: "يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.",
  phoneNumber: "رقم الهاتف",
  phonePlaceholder: "5X XXX XXXX",
  countryCode: "رمز الدولة",
  countryEgypt: "مصر",
  countryUae: "الإمارات العربية المتحدة",
  countrySudan: "السودان",
  invalidPhone: "يرجى إدخال رقم هاتف صحيح.",
  pendingApproval:
    "لا يزال حساب {company} في انتظار موافقة المسؤول. يمكنك تسجيل الدخول فور الموافقة عليه.",
  formValidNotice: "البيانات صحيحة. تسجيل الدخول غير متصل بعد.",
  or: "أو",
  registerCompany: "سجّل شركتك",
  studentsNotice:
    "لا يحتاج الطلاب إلى التسجيل. سجّل الدخول بالحساب الذي أنشأته لك شركتك.",
  testimonialQuote:
    "توقفنا عن ملاحقة كشوف الحضور. أصبح التقرير جاهزاً قبل انتهاء الجلسة.",
  testimonialAuthor: "منى عادل، مسؤولة البرنامج في معسكر مسار",
  sendCode: "إرسال الرمز",
  invalidPhoneNumber: "يرجى إدخال رقم هاتف صحيح.",
  codeRequestMock: "عرض تجريبي: تم إرسال طلب رمز التحقق بنجاح.",

  // Verify OTP / reset password
  changeNumber: "تغيير الرقم",
  verifyOtpDescription:
    "أدخل رقم الهاتف المسجل في حسابك. سنرسل إليك رمزاً مكوناً من 4 أرقام.",
  verificationCode: "رمز التحقق",
  newPassword: "كلمة المرور الجديدة",
  newPasswordPlaceholder: "8 أحرف على الأقل",
  verify: "تحقق",
  verifying: "جارٍ التحقق…",
  resendPrompt: "لم تستلمه؟",
  resendIn: "إعادة الإرسال خلال {seconds} ثانية",
  resendAction: "إعادة الإرسال",
  invalidOtp: "أدخل رمز التحقق المكون من 4 أرقام.",
  invalidNewPassword: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.",
  verifyOtpMockNotice:
    "عرض تجريبي: تم التحقق من الرمز. إعادة تعيين كلمة المرور غير متصلة بعد.",

  // Password reset success
  passwordResetSuccessTitle: "إعادة تعيين كلمة المرور",
  passwordResetSuccessDescription:
    "يمكنك الآن تسجيل الدخول باستخدام كلمة المرور الجديدة.",

  register: {
    title: "إنشاء حساب شركتك",
    description: "سجّل شركتك وابدأ بإدارة مكتبك الافتراضي.",

    fields: {
      companyName: "اسم الشركة",
      fullName: "الاسم الكامل",
      phone: "رقم الهاتف",
      password: "كلمة المرور",
      confirmPassword: "تأكيد كلمة المرور",
      studentCount: "عدد الطلاب",
    },

    placeholders: {
      companyName: "أدخل اسم الشركة",
      fullName: "أدخل اسمك الكامل",
      phone: "أدخل رقم هاتفك",
      password: "أنشئ كلمة مرور",
      confirmPassword: "أعد إدخال كلمة المرور",
      studentCount: "اختر عدد الطلاب",
    },

    options: {
      studentCount: {
        "1-20": "من 1 إلى 20 طالباً",
        "21-50": "من 21 إلى 50 طالباً",
        "51-100": "من 51 إلى 100 طالب",
        "100+": "أكثر من 100 طالب",
      },
    },

    terms: {
      agreement: "أوافق على",
      terms: "الشروط والأحكام",
      and: "و",
      privacy: "سياسة الخصوصية",
    },

    actions: {
      submit: "إنشاء الحساب",
      submitting: "جارٍ إنشاء الحساب...",
      alreadyHaveAccount: "لديك حساب بالفعل؟",
      login: "تسجيل الدخول",
    },

    validation: {
      companyNameRequired: "اسم الشركة مطلوب.",
      fullNameRequired: "الاسم الكامل مطلوب.",
      phoneRequired: "رقم الهاتف مطلوب.",
      invalidPhone: "يرجى إدخال رقم هاتف صحيح.",
      passwordRequired: "كلمة المرور مطلوبة.",
      passwordMinLength: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.",
      confirmPasswordRequired: "يرجى تأكيد كلمة المرور.",
      passwordMismatch: "كلمتا المرور غير متطابقتين.",
      studentCountRequired: "يرجى اختيار عدد الطلاب.",
      termsRequired: "يجب الموافقة على الشروط والأحكام.",
    },

    visual: {
      imageAlt: "رسم توضيحي لمنصة Cirvo للمكاتب الافتراضية",
      heading: "مكتبك الافتراضي، أصبح أبسط.",
      description: "اجمع فريقك وأدر مساحة عملك من مكان واحد.",
    },
  },
} as const;

export default ar;
