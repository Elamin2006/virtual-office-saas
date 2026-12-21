const en = {
  brand: "Cirvo",
  login: "Sign in",
  loginSubmitting: "Signing in…",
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
    "Enter your phone number and we'll send you a 6-digit code to reset your password.",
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

  // Login two-step verification
  loginOtpTitle: "Two-step verification",
  loginOtpDescription: "Enter the 6-digit code we sent to {phone}.",
  loginOtpVerify: "Verify code",
  loginOtpVerifying: "Verifying…",
  resendSent: "A new code was sent.",
  sendingCode: "Sending…",
  networkError:
    "Unable to reach the server. Check your connection and try again.",
  genericError: "Something went wrong. Please try again.",
  tooManyRequests: "Too many attempts. Please wait and try again.",
  registrationSuccessTitle: "Company account created",
  registrationSuccessDescription:
    "Your organization is pending approval. You can sign in once it is approved.",
  resetCodeSent:
    "If the phone number matches an account, we sent a 6-digit code.",
  resetSessionExpired: "Start the password reset again to continue.",

  // Verify OTP / reset password
  changeNumber: "Change number",
  verifyOtpDescription:
    "Enter the 6-digit code we sent to your phone, then choose a new password.",
  verificationCode: "Verification code",
  newPassword: "New password",
  newPasswordPlaceholder: "At least 8 characters",
  confirmNewPassword: "Confirm new password",
  confirmNewPasswordPlaceholder: "Re-enter your new password",
  verify: "Verify",
  verifying: "Verifying…",
  resendPrompt: "Didn't get it?",
  resendIn: "Resend in {seconds}s",
  resendAction: "Resend",
  invalidOtp: "Enter the 6-digit code.",
  invalidNewPassword: "Password must contain at least 8 characters.",
  confirmNewPasswordRequired: "Confirm your new password.",
  invalidConfirmPassword: "Passwords do not match.",
  verifyOtpMockNotice:
    "Demo: the code was verified. Password reset is not connected yet.",

  // Password reset success
  passwordResetSuccessTitle: "Password reset",
  passwordResetSuccessDescription:
    "You can now sign in with your new password.",

  marketingSecurity: {
    loadingLabel: "Loading the Cirvo security page",

    hero: {
      eyebrow: "Security & privacy",
      title: "Your data stays yours",
      description:
        "Built from day one on organization isolation, server-side permissions and an audit log nobody can edit.",
    },

    features: {
      organizationIsolation: {
        title: "Full organization isolation",
        description:
          "Every request checks the organization on the server. Guessing a record ID shows nothing.",
      },
      serverPermissions: {
        title: "Server-side permissions",
        description:
          "Hiding a button is not security. Every action is checked by role.",
      },
      auditLog: {
        title: "Immutable audit log",
        description:
          "Changes to attendance, roles and links are logged with who, when and why.",
      },
      driveRecordings: {
        title: "Recordings in your Drive",
        description:
          "Files go to your organization's folder, private links by default.",
      },
      phoneSignIn: {
        title: "Phone sign-in",
        description:
          "12+ character passwords and one-time SMS reset codes that expire in 5 minutes.",
      },
      retentionPolicies: {
        title: "Retention policies",
        description:
          "Choose how long data stays; it is deleted automatically and logged.",
      },
    },

    protection: {
      title: "How we protect data",

      data: {
        encryption: "Encryption in transit (TLS 1.2+) and at rest",
        passwordHash: "Passwords stored with a strong hash, never as text",
        sessionRevocation:
          "Sessions revoked on every device when a password changes",
      },

      account: {
        signInErrors: "One sign-in error for a wrong number or wrong password",
        attemptLimits: "Attempt limits per number and per device",
        staffAccess: "Any staff access to customer data is logged",
      },
    },

    vulnerability: {
      title: "Found a vulnerability?",
      description:
        "Send it to security@cirvo.app and we will respond within 48 hours.",
      action: "Report an issue",
      emailSubject: "Security vulnerability report",
    },
  },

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
        "51-200": "51–200 students",
        "201+": "More than 200 students",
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

  marketingHome: {
    nav: {
      home: "Home",
      features: "Features",
      about: "About",
      pricing: "Pricing",
      security: "Security",
      help: "Help",
      signIn: "Sign in",
      getStarted: "Get started",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      primaryLabel: "Main navigation",
      mobileTitle: "Site navigation",
      mobileDescription:
        "Browse Cirvo sections and account actions, then close this menu.",
    },

    hero: {
      title:
        "The office your team walks into, and the attendance that proves it.",
      description:
        "Cirvo is a virtual office where mentors and students meet, talk, and get real work done — while every join, session, and connected hour is measured and reported.",
      primaryCta: "Create account",
      secondaryCta: "Watch the demo",
      imageAlt:
        "Isometric illustration of the Cirvo virtual office with meeting rooms, shared desks, and team avatars",
      workspaceBadgeTitle: "Private workspace",
      workspaceBadgeSubtitle: "Your team only",
      recordingBadgeTitle: "Recording uploaded",
      recordingBadgeSubtitle: "Google Drive · just now",
    },

    trustedBy: {
      label: "Trusted by teams at",
    },

    loadingLabel: "Loading the Cirvo home page",

    steps: {
      eyebrow: "How attendance is counted",
      title: "From schedule to report, without anyone filling a sheet",
      description:
        "Attendance is calculated from what actually happens in the office, not from what was typed later.",
      items: {
        schedule: {
          title: "Schedule",
          description:
            "Recurring sessions, teams, grace periods, and expected hours are set in advance.",
        },
        join: {
          title: "Join",
          description:
            "Members join from any browser and enter the office. Every join is verified and time-stamped by the server.",
        },
        monitor: {
          title: "Monitor",
          description:
            "Server-confirmed heartbeats track connected time, and interruptions are recorded as they happen.",
        },
        report: {
          title: "Report",
          description:
            "Punctuality and attendance reports update from real events, ready to review or export.",
        },
      },
    },

    lateness: {
      title: "Lateness you can explain to anyone",
      description:
        "Counted lateness is the time after scheduled start, minus the grace period your organization sets.",
      points: {
        statuses:
          "Six clear statuses: On time, Late, Absent, Partial, Excused, Pending review",
        noDoubleCount:
          "Reconnects never double-count time across tabs or devices",
        auditReason:
          "Every correction needs a reason and lands in the audit log",
      },
      card: {
        status: "Late",
        scheduledLabel: "Scheduled start",
        scheduledValue: "6:00 PM",
        graceLabel: "Grace (min)",
        graceValue: "10",
        joinLabel: "First join",
        joinValue: "6:15 PM",
        resultValue: "5",

        resultUnit: "counted minutes",
        resultFormula: "Raw lateness 15 min – grace 10 min",
      },
    },

    drive: {
      title: "Recordings land in your Google Drive by themselves",
      description:
        "Connect Drive once, pick a folder, and finished meetings appear in your organization's Drive — no downloads, no re-uploading.",
      points: {
        organized: "Organized as Organization / Year / Month / Team / Session",
        privateLinks: "Links stay private by default",
        safeRetry: "Failed uploads alert an admin with a safe retry",
      },
      card: {
        previewLabel: "Example session list",
        date: "Tuesday, 10",
        title: "Today's sessions",
        uploaded: "Uploaded",
        uploading: "Uploading",
        retrying: "Retrying",
        founder: {
          title: "Founder standup",
          meta: "09:00 · 4 joined",
        },
        design: {
          title: "Design critique",
          meta: "11:00 · 6 joined",
        },
        officeHours: {
          title: "Backoffice office hours",
          meta: "14:00 · 2 joined",
        },
        uploadState: "Uploaded to Drive automatically after each session",
      },
    },

    access: {
      title: "Links that open the right door, and only that door",
      description:
        "Every invite, guest link, and passwordless sign-in is scoped, expiring, and logged. A guest can never act as a member or student.",
      cta: "See access links",
      card: {
        previewLabel: "Example link scopes",
        privateTitle: "Private workspace link",
        privateMeta: "Members only · sign-in required",
        privateBadge: "Active",
        guestTitle: "Public guest link",
        guestMeta: "Guest · cap 20 guests · host approval",
        guestBadge: "Host approval",
        invitationTitle: "Member invitation",
        invitationMeta: "Invited member · acceptance required",
        invitationBadge: "Pending",
        passwordlessTitle: "Passwordless link",
        passwordlessMeta: "Single use · 15 min · bound to one user",
        passwordlessBadge: "Expiring",
      },
    },

    roles: {
      title: "Everyone sees what their role allows",
      description:
        "Permissions are checked on the server for every request — hiding a button is never the security.",
      items: {
        superAdmin: {
          name: "Super admin",
          description:
            "Platform-wide organizations, plans, usage, and health. Customer-content access is justified and audited.",
        },
        orgAdmin: {
          name: "Organization admin",
          description:
            "One organization. Members, schedules, workspaces, reports, Drive, and access links.",
        },
        mentor: {
          name: "Mentor",
          description:
            "Own schedule, sessions, and attendance. Records only where a host is permitted.",
        },
        student: {
          name: "Student",
          description:
            "Own attendance, schedules, and authorized workspace sessions. No admin controls.",
        },
        guest: {
          name: "Guest",
          description:
            "Only the room and window shared through a scoped guest link.",
        },
      },
    },

    pricing: {
      title: "Priced per seat, billed simply",
      description:
        "Every plan includes the virtual office, attendance, and audit log.",
      popularBadge: "Most popular",
      pricePeriod: "/seat/month",
      disclosure:
        "Illustrative pricing from the design preview. Billing is not connected.",
      plans: {
        starter: {
          name: "Starter",
          description: "For a single club, pilot, or tiny team.",
          price: "$0",
          features: {
            members: "Up to 15 members",
            tracking: "Attendance tracking",
            dailyReport: "Daily attendance report",
            csv: "CSV export",
          },
          cta: "Start free",
        },
        academy: {
          name: "Academy",
          description: "For mentors and students in active cohorts.",
          price: "$8",
          features: {
            members: "Unlimited members",
            rooms: "Up to 25 concurrent rooms",
            reports: "Weekly & monthly reports",
            drive: "Google Drive recordings",
            summaries: "Email summaries",
          },
          cta: "Start 14-day trial",
        },
        institution: {
          name: "Institution",
          description: "For schools and companies with compliance needs.",
          price: "$14",
          features: {
            allAcademy: "Everything in Academy",
            retention: "Custom retention policies",
            analytics: "Advanced analytics",
            support: "Dedicated support",
          },
          cta: "Talk to sales",
        },
      },
    },

    faq: {
      title: "Questions teams ask before switching",
      items: {
        schedulePresent: {
          question: "Does a schedule mark someone present?",
          answer:
            "No. Presence only comes from a verified join. A schedule alone never creates a present event.",
        },
        connectedWorking: {
          question: "Is connected time the same as working time?",
          answer:
            "No. Connected time is server-confirmed time in the office. It is reported separately from presence, media participation, and any approved idle or break data.",
        },
        signIn: {
          question: "How do people sign in?",
          answer:
            "Registered members sign in with their phone number and password. Invited guests use a scoped link, and passwordless links are short-lived and bound to one user.",
        },
        tenantIsolation: {
          question: "Can Organization A see Organization B?",
          answer:
            "No. Every record is scoped to its organization, and tenant boundaries are enforced on the server for every request.",
        },
      },
    },

    testimonials: {
      title: "What teams that moved to Cirvo say",
      description:
        "From small bootcamps to academies with hundreds of students.",
      items: {
        mona: {
          quote:
            "We stopped chasing attendance sheets. The report is ready before the session ends.",
          name: "Mona Adel",
          role: "Program lead, Masar Bootcamp",
        },
        omar: {
          quote:
            "Students walk into the office instead of a waiting room. Attendance finally feels like a habit, not a chase.",
          name: "Omar Hagag",
          role: "Operations lead, Orbit Labs",
        },
        laila: {
          quote:
            "The grace period and audit log settled every dispute before it reached my desk.",
          name: "Laila Mansour",
          role: "Founder, Qimma Tech",
        },
      },
    },

    learnMore: {
      title: "Learn more about Cirvo",
      cards: {
        features: {
          title: "All features",
          description:
            "Schedules, attendance, reports, recordings, and audit history.",
          action: "See features",
        },
        security: {
          title: "Security & privacy",
          description:
            "Permissions, tenant separation, encrypted Google credentials, and audit logs.",
          action: "How we protect your data",
        },
        help: {
          title: "Help center",
          description: "Guides for admins, mentors, and students.",
          action: "Open the help center",
        },
      },
    },

    cta: {
      title: "Open your office before tomorrow's first session",
      description: "14 days free. No card. Cancel when the trial ends.",
      primary: "Create account",
      secondary: "Compare plans",
    },

    footer: {
      tagline: "The virtual office with attendance you can defend.",
      productTitle: "Product",
      companyTitle: "Company",
      trustTitle: "Trust",
      links: {
        features: "Features",
        pricing: "Pricing",
        drive: "Google Drive recordings",
        about: "About",
        contact: "Contact",
        help: "Help",
        security: "Security",
        accessLinks: "Access links",
        roles: "Roles & permissions",
      },
      rights: "© Cirvo. All rights reserved.",
    },
  },

  marketingFeatures: {
    hero: {
      eyebrow: "Feature",
      title: "Everything your team needs to work together, in one place",
      description:
        "A virtual office you move around in, attendance that counts itself, and recordings saved to Drive without anyone remembering.",
      imageAlt:
        "Isometric illustration of the Cirvo virtual office with rooms, desks, a lounge, and team avatars",
    },

    loadingLabel: "Loading the Cirvo features page",

    sixParts: {
      title: "Six parts that work together",
      description:
        "Each part feeds the next, so attendance and reports come from what really happened.",

      virtualOffice: {
        title: "Virtual office",
        description:
          "Rooms, desks and a lounge. Walk up to someone and audio and video start on their own; private rooms stay locked.",
        rooms: {
          lobby: "Lobby",
          public: "Public",
          mentorRoom: "Mentor Room A",
          private: "Private",
          mentor: "Yusuf, mentor",
          student: "Nour, student",
          lounge: "Lounge",
          proximityAudio: "Proximity audio",
          focusRoom: "Focus room",
          quiet: "Quiet",
        },
        onlineSummary: "14 online now, 2 talking in the Lobby",
        demoCta: "Walk around the demo",
        avatarsLabel: "Members active in the office",
      },

      attendance: {
        title: "Smart attendance",
        description: "Every event becomes one clear status.",
        events: {
          joined: "Joined",
          heartbeat: "Heartbeat confirmed",
          disconnected: "Disconnected",
          reconnected: "Reconnected, not double counted",
        },
        status: "On Time",
      },

      reports: {
        title: "Reports",
        description: "Daily, weekly and monthly, exportable to CSV.",
        value: "93%",
        delta: "15%",
        caption: "Punctuality, last 8 weeks",
        chartLabel:
          "Punctuality trend over the last 8 weeks, rising to 93 percent",
      },

      schedules: {
        title: "Schedules",
        description: "Days, hours, time zone and grace period.",
        chartLabel: "Weekly schedule hours across seven days",
      },

      recordings: {
        title: "Recordings to Drive",
        description: "Uploads to your folder, with retries.",
        items: {
          standup: "Frontend standup",
          critique: "Design critique",
        },
        status: {
          uploaded: "Uploaded",
          uploading: "Uploading",
        },
        uploadLabel: "Upload progress for Design critique",
      },

      accessLinks: {
        title: "Access links",
        description: "The right door, and only that door.",
        rows: {
          private: {
            label: "Private",
            meta: "sign-in required",
          },
          guest: {
            label: "Guest",
            meta: "expires Dec 8",
          },
          passwordless: {
            label: "Passwordless",
            meta: "single use",
          },
        },
      },
    },

    details: {
      title: "The details that make a difference",
      description:
        "Small things that make the numbers in your reports worth trusting.",
      usualTitle: "The usual attendance sheet",
      cirvoTitle: "With Cirvo",
      usual: {
        reconnects: {
          label: "Reconnects",
          description: "Two tabs or a dropped connection get counted twice.",
        },
        verification: {
          label: "Verification window",
          description:
            "Marked absent at 6:01 PM, before anyone had a chance to join.",
        },
        corrections: {
          label: "Corrections",
          description: "Cells edited quietly, with no record of who or why.",
        },
        measured: {
          label: "What gets measured",
          description: 'One number labelled "hours worked".',
        },
      },
      cirvo: {
        reconnects:
          "Counted once across tabs and devices, with disconnected time kept separate.",
        verification:
          "Absent only after the session and its verification window end.",
        corrections:
          "Every change needs a reason and lands in the audit log with the actor and time.",
        measured:
          "Connected time, idle time and audio/video participation, each shown honestly on its own.",
      },
    },
  },

  marketingAbout: {
    loadingLabel: "Loading the Cirvo about page",

    hero: {
      eyebrow: "About Cirvo",
      title: "Built so remote teams feel like they share one place",
      description:
        "We started when we saw bootcamps and academies losing hours every week on attendance sheets nobody trusted.",
      stats: {
        organizations: {
          value: "120+",
          label: "organizations use Cirvo",
        },
        students: {
          value: "9,000+",
          label: "students and mentors",
        },
        hours: {
          value: "4.2M",
          label: "connected hours measured",
        },
        uptime: {
          value: "99.9%",
          label: "uptime",
        },
      },
    },

    story: {
      title: "Our story",
      imageAlt:
        "Isometric illustration of the Cirvo virtual office with meeting rooms, shared desks, a lounge, and team avatars",
      paragraphs: {
        first:
          "In 2024 we ran an online bootcamp for 200 students. Every day we spent an hour matching meeting links against the attendance sheet, and the numbers still disagreed.",
        second:
          "So we built Cirvo: a virtual office people like walking into, with attendance that comes out of it by clear rules anyone can explain.",
      },
    },

    beliefs: {
      title: "What we believe",
      items: {
        honest: {
          title: "Honest numbers",
          subtitle: "Numbers you can explain",
          eyebrow: "Honest numbers",
          headline: "We call connected time connected time, not productivity.",
          panelTitle: "In the product",
          panelDescription:
            "In every report, connected, idle and audio/video time sit in separate columns, each with its rule.",
          metrics: {
            connected: "Connected",
            idle: "Idle",
            media: "Audio / video",
          },
        },
        privacy: {
          title: "Privacy first",
          subtitle: "Your data stays yours",
          eyebrow: "Privacy first",
          headline: "Your organization's data never leaves your organization.",
          panelTitle: "In the product",
          panelDescription:
            "Every record belongs to one organization, and permissions are checked on the server for every request.",
          points: {
            scoped: "Organization data is isolated from other tenants",
            credentials: "Google Drive credentials are encrypted",
            audited: "Support access is justified and audited",
          },
        },
        simplicity: {
          title: "Real simplicity",
          subtitle: "One button to start",
          eyebrow: "Real simplicity",
          headline: "Nobody should need a manual to join a session.",
          panelTitle: "In the product",
          panelDescription:
            "One button opens the office. Joining, presence, and attendance follow from it, without a second tool.",
          points: {
            join: "One click from any browser",
            schedule: "Schedules and grace periods are set once",
            reports: "Reports build themselves after each session",
          },
        },
      },
    },

    team: {
      title: "The team",
      members: {
        yasmin: {
          name: "Yasmin Fouad",
          role: "Co-founder, CEO",
          description: "Ran a 200-student bootcamp before building Cirvo.",
          status: "Available, Studio A",
        },
        mohamed: {
          name: "Mohamed Rashad",
          role: "Co-founder, CTO",
          description: "Owns the attendance engine and its rules.",
          status: "Focusing, Focus room",
        },
        heba: {
          name: "Heba Samy",
          role: "Head of design",
          description: "Draws every room in the virtual office.",
          status: "Available, Lounge",
        },
        khaled: {
          name: "Khaled Nabil",
          role: "Customer success",
          description: "Onboards every new academy personally.",
          status: "In a call, Lobby",
        },
      },
    },
  },

  helpCenter: {
    hero: {
      eyebrow: "Security & privacy",
      title: "How can we help?",
      description: "Search the guides or pick a topic below.",
      searchPlaceholder: "How do I change the grace period?",
    },
    categories: {
      gettingStarted: {
        title: "Getting started",
        description: "Create your organization and invite your team",
        count: "8 articles",
      },
      virtualOffice: {
        title: "Virtual office",
        description: "Rooms, audio, video and screen sharing",
        count: "12 articles",
      },
      attendance: {
        title: "Attendance & lateness",
        description: "Statuses, grace period and corrections",
        count: "10 articles",
      },
      reports: {
        title: "Reports",
        description: "Reading reports and exporting",
        count: "6 articles",
      },
      recordings: {
        title: "Recordings & Drive",
        description: "Connecting and fixing uploads",
        count: "7 articles",
      },
      billing: {
        title: "Account & billing",
        description: "Plans, payment and seats",
        count: "9 articles",
      },
    },
    articles: {
      latenessCalculation: {
        title: "How is counted lateness calculated?",
        answer:
          "Counted lateness is calculated by subtracting your organization's configured grace period from the time between the scheduled start and the member's first verified join. For example, joining 15 minutes late with a 10-minute grace period results in 5 counted minutes.",
      },
      pendingReview: {
        title: 'Why does a student show "Pending review"?',
        answer:
          "Pending review indicates that the attendance record requires verification or a review before its final status is confirmed. An administrator can inspect the record and apply an appropriate correction with an explanation.",
      },
      googleDrive: {
        title: "Connecting Google Drive and picking a folder",
        answer:
          "Connect your organization's Google Drive account, authorize access and select the destination folder. Recordings can then be organized automatically. An administrator can check the upload status if a recording fails.",
      },
      guestLink: {
        title: "Creating a guest link for an outside speaker",
        answer:
          "A guest link provides restricted access to a designated virtual office session. Share the generated link with the guest and make sure its configured access period and permissions are appropriate.",
      },
      forgotPassword: {
        title: "A student forgot their password",
        answer:
          "Students should use the password recovery process from the sign-in page. They can enter their registered phone number and follow the verification instructions to reset their password.",
      },
    },
    mostRead: "Most read",
    clearFilters: "Clear filters",
    noResults: "No matching guides found.",
    noResultsDescription:
      "Try another search term or browse the available categories.",
    contactTitle: "Still need help?",
    contactDescription: "Support replies during business hours.",
    contactButton: "Contact support",
  },
} as const;

export default en;
