const en = {
  brand: "Cirvo",
  login: "Sign in",
  logout: "Sign out",
  email: "Email address",
  password: "Password",
  signIn: "Sign in to your account",
  loginDescription: "Enter your details to access your virtual office.",
  emailPlaceholder: "name@example.com",
  passwordPlaceholder: "Enter your password",
  forgotPassword: "Forgot password?",
  demoNotice:
    "Demo mode: use any valid email and a password of at least 6 characters.",
  dashboard: "Dashboard",
  meetings: "Meetings",
  employees: "Employees",
  workspace: "Workspace",
  settings: "Settings",
  welcome: "Welcome back",
  dashboardSubtitle: "Here is an overview of your virtual office.",
  activeMembers: "Active members",
  upcomingMeetings: "Upcoming meetings",
  workspaceUsage: "Workspace usage",
  recentActivity: "Recent activity",
  activityOne: "Your workspace was updated.",
  activityTwo: "A new meeting was scheduled.",
  activityThree: "Your team profile is up to date.",
  overview: "Overview",
  comingSoon: "This section is ready for future development.",
  forgotPasswordTitle: "Reset your password",
  forgotPasswordDescription:
    "Password recovery will be available when authentication is connected.",
  backToDashboard: "Back to dashboard",
  backToLogin: "Back to sign in",
  notFoundTitle: "Page not found",
  notFoundDescription: "The page you are looking for does not exist.",
  languageToggle: "العربية",
  invalidEmail: "Please enter a valid email address.",
  invalidPassword: "Password must contain at least 6 characters.",
  phoneNumber: "Phone number",
  phonePlaceholder: "5X XXX XXXX",
  countryCode: "Country code",
  countryEgypt: "Egypt",
  countryUae: "United Arab Emirates",
  countrySudan: "Sudan",
  invalidPhone: "Please enter a valid phone number.",
  pendingApproval:
    "{company} is still waiting for admin approval. You can sign in as soon as it’s approved.",
  formValidNotice: "Details look good. Sign-in is not connected yet.",
  or: "or",
  registerCompany: "Register your company",
  studentsNotice:
    "Students don’t register. Sign in with the account your company created for you.",
  testimonialQuote:
    "We stopped chasing attendance sheets. The report is ready before the session ends.",
  testimonialAuthor: "Mona Adel, Program lead at Masar Bootcamp",
  sendCode: "Send code",
  invalidPhoneNumber: "Please enter a valid phone number.",
  codeRequestMock:
    "Demo: your verification code request was submitted successfully.",

  // Verify OTP / reset password
  changeNumber: "Change number",
  verifyOtpDescription:
    "Enter the phone number on your account. We'll text you a 4-digit code.",
  verificationCode: "Verification code",
  newPassword: "New password",
  newPasswordPlaceholder: "At least 8 characters",
  verify: "Verify",
  verifying: "Verifying…",
  resendPrompt: "Didn't get it?",
  resendIn: "Resend in {seconds}s",
  resendAction: "Resend",
  invalidOtp: "Enter the 4-digit code.",
  invalidNewPassword: "Password must contain at least 8 characters.",
  verifyOtpMockNotice:
    "Demo: the code was verified. Password reset is not connected yet.",

  // Password reset success
  passwordResetSuccessTitle: "Password reset",
  passwordResetSuccessDescription:
    "You can now sign in with your new password.",

  register: {
    title: "Create your company account",
    description:
      "Register your company and start managing your virtual office.",

    fields: {
      companyName: "Company name",
      fullName: "Full name",
      phone: "Phone number",
      password: "Password",
      confirmPassword: "Confirm password",
      studentCount: "Number of students",
    },

    placeholders: {
      companyName: "Enter your company name",
      fullName: "Enter your full name",
      phone: "Enter your phone number",
      password: "Create a password",
      confirmPassword: "Re-enter your password",
      studentCount: "Select the number of students",
    },

    options: {
      studentCount: {
        "1-20": "1–20 students",
        "21-50": "21–50 students",
        "51-100": "51–100 students",
        "100+": "More than 100 students",
      },
    },

    terms: {
      agreement: "I agree to the",
      terms: "Terms and Conditions",
      and: "and",
      privacy: "Privacy Policy",
    },

    actions: {
      submit: "Create account",
      submitting: "Creating account...",
      alreadyHaveAccount: "Already have an account?",
      login: "Sign in",
    },

    validation: {
      companyNameRequired: "Company name is required.",
      fullNameRequired: "Full name is required.",
      phoneRequired: "Phone number is required.",
      invalidPhone: "Please enter a valid phone number.",
      passwordRequired: "Password is required.",
      passwordMinLength: "Password must contain at least 8 characters.",
      confirmPasswordRequired: "Please confirm your password.",
      passwordMismatch: "Passwords do not match.",
      studentCountRequired: "Please select the number of students.",
      termsRequired: "You must accept the Terms and Conditions.",
    },

    visual: {
      imageAlt: "Cirvo virtual office platform illustration",
      heading: "Your virtual office, simplified.",
      description:
        "Bring your team together and manage your workspace in one place.",
    },
  },
} as const;

export default en;
