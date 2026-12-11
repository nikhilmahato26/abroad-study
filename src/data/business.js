export const businessData = {
  name: "ABROAD PLANNERS",
  type: "Job and Education Visa Consultancy",
  email: "abroadplanners555@gmail.com",
  phone: "+91-8144018599",
  whatsappNumber: "918144018599", // Configuration variable - update this later
  whatsappMessageTemplate: "Hello Abroad Planners! I would like to schedule a consultation regarding ",
  payment: {
    provider: "Razorpay",
    razorpayMeUrl: "https://razorpay.me/@abroadplanners",
    handle: "@abroadplanners",
    currency: "INR",
    purposes: [
      { value: "job-visa-registration", label: "Job Visa Registration Fee" },
      { value: "education-visa-consultation", label: "Education Visa Consultation Fee" },
      { value: "visa-documentation", label: "Visa & Documentation Support" },
      { value: "post-visa-settlement", label: "Post-Visa / Main Payment" },
      { value: "other", label: "Other Consultation / Service Fee" },
    ],
  },
  addresses: [
    {
      title: "Hyderabad Office",
      city: "Hyderabad",
      lines: [
        "8-2-334/1/1",
        "Plot #6, Flat 203 LN's Hormony Park, Road No: 5",
        "Banjara Hills",
        "Hyderabad, Telangana – 500034"
      ],
      googleMapsQuery: "LN's Harmony Park Banjara Hills Hyderabad",
    },
    {
      title: "Bhubaneswar Office",
      city: "Bhubaneswar",
      lines: [
        "Plot No 44/4, Lane 4,",
        "Divya Vihar,",
        "Samantaarapur,",
        "Bhubaneswar, Odisha – 751002"
      ],
      googleMapsQuery: "Samantaarapur Bhubaneswar",
    }
  ],
  services: [
    {
      id: "job-visa",
      title: "JOB VISA CONSULTING & GLOBAL PLACEMENT",
      shortTitle: "Job Visa",
      description: "Pay after visa job opportunities across Warehouses, Companies, Logistics, Manufacturing, and Farms in Poland, Germany, UK, Canada, UAE & more with complete documentation and settlement care.",
    },
    {
      id: "education-visa",
      title: "EDUCATION VISA CONSULTING",
      shortTitle: "Education Visa",
      description: "Support for students planning international education opportunities.",
    },
    {
      id: "career-consulting",
      title: "CAREER CONSULTING",
      shortTitle: "Career Consulting",
      description: "Professional guidance for people exploring career opportunities abroad.",
    },
    {
      id: "study-abroad-counseling",
      title: "STUDY ABROAD COUNSELING",
      shortTitle: "Study Abroad Counseling",
      description: "Abroad Planners guides students with personalized counseling for country selection, course planning, university shortlisting, visa preparation, career direction, and long-term academic success.",
    },
    {
      id: "visa-documentation-support",
      title: "VISA & DOCUMENTATION SUPPORT",
      shortTitle: "Visa & Documentation",
      description: "Abroad Planners helps students prepare for the visa process with proper document guidance, application support, financial documentation review, interview preparation, and step-by-step assistance to reduce confusion.",
    },
    {
      id: "admissions-assistance",
      title: "INTERNATIONAL ADMISSIONS ASSISTANCE",
      shortTitle: "Admissions Assistance",
      description: "We support students and recruitment partners through the complete admission process, including course selection, document guidance, application coordination, offer follow-ups, and communication with universities and colleges.",
    },
    {
      id: "education-events",
      title: "EDUCATION EVENTS & WORKSHOPS",
      shortTitle: "Events & Workshops",
      description: "We organize seminars, webinars, student interaction sessions, agent meets, and institutional workshops to promote international education opportunities and create stronger engagements.",
    },
    {
      id: "pre-departure-settlement",
      title: "PRE-DEPARTURE & SETTLEMENT GUIDANCE",
      shortTitle: "Pre-Departure & Settlement",
      description: "Abroad Planners supports students even after admission by guiding them on travel planning, accommodation, airport arrival, basic living arrangements, and important pre-departure steps for a smooth study-abroad journey.",
    }
  ],
  features: [
    "Professional Guidance",
    "Personalized Consultation",
    "Education Visa Support",
    "Job Visa Consultation",
    "Clear Process",
    "One-to-One Assistance"
  ]
}
