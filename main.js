const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

/* Mobile Menu */

function toggleMenu() {
  if (navLinks) {
    navLinks.classList.toggle("active");
  }
}

function closeMenu() {
  if (navLinks) {
    navLinks.classList.remove("active");
  }
}

/* Theme */

function setThemeIcon() {
  if (!themeIcon) return;

  if (document.body.classList.contains("dark-mode")) {
    themeIcon.innerHTML = `
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="4"></circle>
        <path d="M12 2V4"></path>
        <path d="M12 20V22"></path>
        <path d="M4.93 4.93L6.34 6.34"></path>
        <path d="M17.66 17.66L19.07 19.07"></path>
        <path d="M2 12H4"></path>
        <path d="M20 12H22"></path>
        <path d="M4.93 19.07L6.34 17.66"></path>
        <path d="M17.66 6.34L19.07 4.93"></path>
      </svg>
    `;
  } else {
    themeIcon.innerHTML = `
      <svg viewBox="0 0 24 24">
        <path d="M21 14.5C19.8 15.1 18.5 15.4 17.1 15.4C12.4 15.4 8.6 11.6 8.6 6.9C8.6 5.5 8.9 4.2 9.5 3C5.8 4.1 3 7.6 3 11.7C3 16.8 7.2 21 12.3 21C16.4 21 19.9 18.2 21 14.5Z"></path>
      </svg>
    `;
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("internHighTheme", "dark");
  } else {
    localStorage.setItem("internHighTheme", "light");
  }

  setThemeIcon();
}

window.addEventListener("load", function () {
  const savedTheme = localStorage.getItem("internHighTheme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }

  setThemeIcon();
});

/* Login / Signup */

const authModal = document.getElementById("authModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const authButton = document.getElementById("authButton");
const nameField = document.getElementById("nameField");
const switchText = document.getElementById("switchText");
const authForm = document.getElementById("authForm");

let isSignupMode = false;

function openLogin() {
  if (!authModal) return;

  isSignupMode = false;

  modalTitle.textContent = "Sign In";
  modalText.textContent = "Welcome back to InternHigh.";
  authButton.textContent = "Sign In";

  nameField.classList.add("hidden");
  nameField.removeAttribute("required");

  switchText.innerHTML = `Don't have an account? <span onclick="openSignup()">Create one</span>`;

  authModal.classList.add("active");
}

function openSignup() {
  if (!authModal) return;

  isSignupMode = true;

  modalTitle.textContent = "Create Account";
  modalText.textContent = "Start finding internships near you.";
  authButton.textContent = "Create Account";

  nameField.classList.remove("hidden");
  nameField.setAttribute("required", true);

  switchText.innerHTML = `Already have an account? <span onclick="openLogin()">Sign in</span>`;

  authModal.classList.add("active");
}

function closeModal() {
  if (authModal) {
    authModal.classList.remove("active");
  }
}

window.addEventListener("click", function (event) {
  if (authModal && event.target === authModal) {
    closeModal();
  }

  const companyModal = document.getElementById("companyModal");

  if (companyModal && event.target === companyModal) {
    closeCompanyModal();
  }
});

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);

  if (section) {
    section.scrollIntoView({
      behavior: "smooth"
    });
  }
}

if (authForm) {
  authForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    let name = "";

    if (nameField) {
      name = nameField.value.trim();
    }

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    if (isSignupMode && !name) {
      alert("Please enter your full name.");
      return;
    }

    if (isSignupMode) {
      localStorage.setItem("internHighUser", name);
      alert(`Welcome to InternHigh, ${name}!`);
    } else {
      alert("Signed in successfully!");
    }

    closeModal();
    window.location.href = "search.html";
  });
}

/* Company Data */

const companies = [
  {
    id: 1,
    name: "EduSpark Learning Lab",
    industry: "Education and Training",
    location: "Dubai Knowledge Park",
    distance: 7,
    minAge: 15,
    maxAge: 18,
    certificate: "completion certificate",
    majors: ["high school", "business", "media", "computer science", "information technology"],
    interests: ["content", "research", "customer service", "web development", "social media"],
    email: "students@eduspark.ae",
    phone: "+971 50 101 1500",
    website: "www.eduspark.ae",
    description:
      "EduSpark Learning Lab gives school students beginner-friendly exposure to learning content, student support and simple digital projects."
  },
  {
    id: 2,
    name: "Junior Code Academy",
    industry: "Coding Education",
    location: "Dubai Internet City",
    distance: 8,
    minAge: 15,
    maxAge: 18,
    certificate: "training certificate",
    majors: ["high school", "computer science", "information technology", "software engineering", "data science"],
    interests: ["web development", "mobile app development", "ai", "data analysis", "research"],
    email: "hello@juniorcode.ae",
    phone: "+971 55 202 1515",
    website: "www.juniorcode.ae",
    description:
      "Junior Code Academy offers student internships in basic coding, website support, simple app testing and learning content creation."
  },
  {
    id: 3,
    name: "SocialBee Studio",
    industry: "Social Media and Content",
    location: "Business Bay",
    distance: 12,
    minAge: 15,
    maxAge: 20,
    certificate: "experience letter",
    majors: ["high school", "marketing", "media", "design", "business"],
    interests: ["social media", "content", "digital marketing", "design", "sales"],
    email: "interns@socialbee.ae",
    phone: "+971 52 515 1515",
    website: "www.socialbee.ae",
    description:
      "SocialBee Studio lets young students support content calendars, short captions, simple visuals and social media research."
  },
  {
    id: 4,
    name: "GreenSteps Community Projects",
    industry: "Sustainability and Community",
    location: "Jumeirah Lakes Towers",
    distance: 6,
    minAge: 15,
    maxAge: 18,
    certificate: "completion certificate",
    majors: ["high school", "business", "engineering", "health sciences", "media"],
    interests: ["research", "operations", "customer service", "content", "social media"],
    email: "volunteer@greensteps.ae",
    phone: "+971 56 151 2200",
    website: "www.greensteps.ae",
    description:
      "GreenSteps gives students project exposure in sustainability campaigns, community events and simple research tasks."
  },
  {
    id: 5,
    name: "LittleInventors STEM Club",
    industry: "STEM and Innovation",
    location: "Dubai Silicon Oasis",
    distance: 18,
    minAge: 15,
    maxAge: 18,
    certificate: "training certificate",
    majors: ["high school", "engineering", "computer science", "information technology", "data science"],
    interests: ["research", "web development", "ai", "operations", "data analysis"],
    email: "learn@littleinventors.ae",
    phone: "+971 58 151 3030",
    website: "www.littleinventors.ae",
    description:
      "LittleInventors STEM Club supports school students with robotics demos, basic STEM workshops and beginner project assistance."
  },
  {
    id: 6,
    name: "BookNest Library Hub",
    industry: "Library and Research Support",
    location: "Al Barsha",
    distance: 9,
    minAge: 15,
    maxAge: 18,
    certificate: "completion certificate",
    majors: ["high school", "psychology", "media", "business", "marketing"],
    interests: ["research", "content", "customer service", "social media"],
    email: "students@booknest.ae",
    phone: "+971 50 151 4040",
    website: "www.booknest.ae",
    description:
      "BookNest Library Hub offers student-friendly roles in reading programs, research support, catalog help and event coordination."
  },
  {
    id: 7,
    name: "SkillBridge Youth Center",
    industry: "Youth Development",
    location: "Mirdif",
    distance: 22,
    minAge: 15,
    maxAge: 18,
    certificate: "experience letter",
    majors: ["high school", "business", "marketing", "media", "psychology"],
    interests: ["customer service", "hr", "operations", "content", "research"],
    email: "youth@skillbridge.ae",
    phone: "+971 54 151 5050",
    website: "www.skillbridge.ae",
    description:
      "SkillBridge Youth Center gives students supervised exposure to training events, student registration, basic HR and admin support."
  },
  {
    id: 8,
    name: "PixelPanda Creative Lab",
    industry: "Design and Creative Media",
    location: "Al Quoz",
    distance: 10,
    minAge: 15,
    maxAge: 19,
    certificate: "completion certificate",
    majors: ["high school", "design", "media", "marketing", "business"],
    interests: ["design", "content", "social media", "digital marketing"],
    email: "create@pixelpanda.ae",
    phone: "+971 56 151 6060",
    website: "www.pixelpanda.ae",
    description:
      "PixelPanda Creative Lab accepts young students for simple design assistance, mood boards, content ideas and campaign research."
  },
  {
    id: 9,
    name: "MatchPoint Sports Academy",
    industry: "Sports and Events",
    location: "Dubai Sports City",
    distance: 13,
    minAge: 15,
    maxAge: 18,
    certificate: "training certificate",
    majors: ["high school", "hospitality", "business", "media", "marketing"],
    interests: ["customer service", "content", "hospitality", "social media", "operations"],
    email: "team@matchpoint.ae",
    phone: "+971 55 151 7070",
    website: "www.matchpoint.ae",
    description:
      "MatchPoint Sports Academy offers school-friendly support roles for sports events, registration desks and social media coverage."
  },
  {
    id: 10,
    name: "CareKind Community Clinic",
    industry: "Healthcare Administration",
    location: "Dubai Healthcare City",
    distance: 14,
    minAge: 15,
    maxAge: 18,
    certificate: "completion certificate",
    majors: ["high school", "health sciences", "psychology", "business"],
    interests: ["healthcare", "customer service", "research", "operations"],
    email: "students@carekind.ae",
    phone: "+971 4 151 8080",
    website: "www.carekind.ae",
    description:
      "CareKind Community Clinic gives students exposure to healthcare administration, wellness awareness and patient service support."
  },
  {
    id: 11,
    name: "BrightPath Tutoring Center",
    industry: "Education Support",
    location: "Dubai Marina",
    distance: 4,
    minAge: 15,
    maxAge: 18,
    certificate: "experience letter",
    majors: ["high school", "business", "media", "psychology", "computer science"],
    interests: ["research", "content", "customer service", "social media", "data analysis"],
    email: "support@brightpath.ae",
    phone: "+971 52 151 9090",
    website: "www.brightpath.ae",
    description:
      "BrightPath Tutoring Center allows school students to assist with class coordination, worksheets, basic data entry and student support."
  },
  {
    id: 12,
    name: "YouthMakers Innovation Hub",
    industry: "Entrepreneurship and Startups",
    location: "Dubai Design District",
    distance: 16,
    minAge: 15,
    maxAge: 20,
    certificate: "recommendation letter",
    majors: ["high school", "business", "engineering", "computer science", "marketing", "design"],
    interests: ["sales", "operations", "design", "web development", "content", "digital marketing"],
    email: "intern@youthmakers.ae",
    phone: "+971 58 151 1010",
    website: "www.youthmakers.ae",
    description:
      "YouthMakers Innovation Hub gives young students exposure to startup ideas, pitch decks, simple market research and operations support."
  },
  {
    id: 13,
    name: "EcoPrint Studio",
    industry: "Printing and Design Services",
    location: "Deira",
    distance: 20,
    minAge: 15,
    maxAge: 18,
    certificate: "training certificate",
    majors: ["high school", "design", "media", "marketing", "business"],
    interests: ["design", "content", "operations", "customer service", "social media"],
    email: "hello@ecoprint.ae",
    phone: "+971 50 152 1111",
    website: "www.ecoprint.ae",
    description:
      "EcoPrint Studio offers supervised roles in print preparation, customer order support, simple design checks and content creation."
  },
  {
    id: 14,
    name: "EventSpark Juniors",
    industry: "Events and Hospitality",
    location: "Downtown Dubai",
    distance: 11,
    minAge: 15,
    maxAge: 18,
    certificate: "experience letter",
    majors: ["high school", "hospitality", "business", "media", "marketing"],
    interests: ["hospitality", "social media", "customer service", "content", "operations"],
    email: "juniors@eventspark.ae",
    phone: "+971 55 152 1212",
    website: "www.eventspark.ae",
    description:
      "EventSpark Juniors helps young students learn event support, guest coordination, registration and basic hospitality operations."
  },
  {
    id: 15,
    name: "TechTrek Robotics Club",
    industry: "Robotics and Learning",
    location: "Sharjah University City",
    distance: 35,
    minAge: 15,
    maxAge: 18,
    certificate: "training certificate",
    majors: ["high school", "engineering", "mechanical engineering", "electrical engineering", "computer science", "information technology"],
    interests: ["ai", "research", "web development", "operations", "data analysis"],
    email: "robotics@techtrek.ae",
    phone: "+971 6 152 1313",
    website: "www.techtrek.ae",
    description:
      "TechTrek Robotics Club gives students exposure to robotics kits, workshop setup, demo assistance and beginner technical tasks."
  },
  {
    id: 16,
    name: "SafeCyber Learning Hub",
    industry: "Cybersecurity Education",
    location: "Dubai Silicon Oasis",
    distance: 18,
    minAge: 15,
    maxAge: 18,
    certificate: "completion certificate",
    majors: ["high school", "cybersecurity", "information technology", "computer science"],
    interests: ["cybersecurity", "research", "content", "data analysis"],
    email: "students@safecyber.ae",
    phone: "+971 54 152 1414",
    website: "www.safecyber.ae",
    description:
      "SafeCyber Learning Hub lets school students support cybersecurity awareness content, beginner research and workshop coordination."
  },
  {
    id: 17,
    name: "CityCare Community Support",
    industry: "Community Service",
    location: "Karama",
    distance: 19,
    minAge: 15,
    maxAge: 18,
    certificate: "completion certificate",
    majors: ["high school", "business", "psychology", "health sciences", "media"],
    interests: ["customer service", "operations", "content", "research", "social media"],
    email: "community@citycare.ae",
    phone: "+971 50 152 1515",
    website: "www.citycare.ae",
    description:
      "CityCare Community Support provides student-friendly exposure to community outreach, support desk work and campaign coordination."
  },
  {
    id: 18,
    name: "FoodieMedia Hub",
    industry: "Food Content and Marketing",
    location: "Jumeirah",
    distance: 17,
    minAge: 15,
    maxAge: 19,
    certificate: "experience letter",
    majors: ["high school", "media", "marketing", "business", "design"],
    interests: ["social media", "content", "design", "customer service", "digital marketing"],
    email: "content@foodiemedia.ae",
    phone: "+971 56 152 1616",
    website: "www.foodiemedia.ae",
    description:
      "FoodieMedia Hub gives young students a chance to assist with food posts, review research, short captions and simple editing ideas."
  },
  {
    id: 19,
    name: "StartupNest UAE",
    industry: "Startup Support",
    location: "Dubai Internet City",
    distance: 8,
    minAge: 15,
    maxAge: 20,
    certificate: "recommendation letter",
    majors: ["high school", "business", "marketing", "computer science", "design", "media"],
    interests: ["sales", "content", "web development", "operations", "digital marketing", "data analysis"],
    email: "start@startupnest.ae",
    phone: "+971 58 152 1717",
    website: "www.startupnest.ae",
    description:
      "StartupNest UAE offers supervised exposure to startup research, simple websites, customer lists, pitch materials and operations tasks."
  },
  {
    id: 20,
    name: "ConnectAid NGO Desk",
    industry: "Nonprofit and Social Impact",
    location: "Oud Metha",
    distance: 21,
    minAge: 15,
    maxAge: 18,
    certificate: "completion certificate",
    majors: ["high school", "business", "psychology", "health sciences", "media", "marketing"],
    interests: ["customer service", "content", "research", "social media", "operations"],
    email: "students@connectaid.ae",
    phone: "+971 52 152 1818",
    website: "www.connectaid.ae",
    description:
      "ConnectAid NGO Desk allows students to help with awareness campaigns, donor support, research and simple project coordination."
  },
  {
    id: 21,
    name: "NovaTech Solutions",
    industry: "Software Development",
    location: "Dubai Internet City",
    distance: 8,
    minAge: 16,
    maxAge: 25,
    certificate: "completion certificate",
    majors: ["computer science", "information technology", "software engineering", "data science", "engineering"],
    interests: ["web development", "mobile app development", "ai", "data analysis"],
    email: "careers@novatech.ae",
    phone: "+971 50 123 4567",
    website: "www.novatech.ae",
    description:
      "NovaTech Solutions builds web platforms, mobile apps and AI-powered business tools for companies in the UAE."
  },
  {
    id: 22,
    name: "BrightWave Marketing",
    industry: "Digital Marketing",
    location: "Business Bay",
    distance: 12,
    minAge: 16,
    maxAge: 25,
    certificate: "experience letter",
    majors: ["marketing", "business", "media", "design"],
    interests: ["digital marketing", "social media", "content", "sales"],
    email: "internships@brightwave.ae",
    phone: "+971 55 222 8899",
    website: "www.brightwave.ae",
    description:
      "BrightWave Marketing helps brands grow through social media, content creation, paid ads and digital campaigns."
  },
  {
    id: 23,
    name: "PixelCraft Studio",
    industry: "Design and Branding",
    location: "Al Quoz",
    distance: 10,
    minAge: 16,
    maxAge: 25,
    certificate: "completion certificate",
    majors: ["design", "media", "marketing"],
    interests: ["design", "content", "social media"],
    email: "hello@pixelcraft.ae",
    phone: "+971 56 444 9812",
    website: "www.pixelcraft.ae",
    description:
      "PixelCraft Studio creates brand identities, websites, social media visuals and creative campaigns for startups."
  },
  {
    id: 24,
    name: "MediaNest Creative",
    industry: "Media Production",
    location: "Dubai Media City",
    distance: 9,
    minAge: 16,
    maxAge: 25,
    certificate: "completion certificate",
    majors: ["media", "marketing", "design"],
    interests: ["content", "design", "digital marketing", "social media"],
    email: "jobs@medianest.ae",
    phone: "+971 54 333 7654",
    website: "www.medianest.ae",
    description:
      "MediaNest Creative produces videos, podcasts, social media campaigns and digital content for brands."
  },
  {
    id: 25,
    name: "Eventora Hospitality",
    industry: "Hospitality and Events",
    location: "Downtown Dubai",
    distance: 11,
    minAge: 16,
    maxAge: 25,
    certificate: "experience letter",
    majors: ["hospitality", "business", "marketing", "media"],
    interests: ["hospitality", "customer service", "social media"],
    email: "careers@eventora.ae",
    phone: "+971 55 777 8890",
    website: "www.eventora.ae",
    description:
      "Eventora Hospitality works on event planning, guest experience, hospitality support and brand activations."
  },
  {
    id: 26,
    name: "UrbanFlow Operations",
    industry: "Operations and Logistics",
    location: "Jebel Ali",
    distance: 25,
    minAge: 17,
    maxAge: 25,
    certificate: "training certificate",
    majors: ["business", "engineering", "logistics"],
    interests: ["operations", "logistics", "customer service"],
    email: "people@urbanflow.ae",
    phone: "+971 52 777 4411",
    website: "www.urbanflow.ae",
    description:
      "UrbanFlow manages logistics, warehousing and operational support for growing companies across the UAE."
  },
  {
    id: 27,
    name: "DataMind AI",
    industry: "Artificial Intelligence",
    location: "Dubai Silicon Oasis",
    distance: 18,
    minAge: 18,
    maxAge: 25,
    certificate: "recommendation letter",
    majors: ["computer science", "data science", "software engineering", "information technology"],
    interests: ["ai", "data analysis", "web development"],
    email: "talent@datamind.ai",
    phone: "+971 58 900 3344",
    website: "www.datamind.ai",
    description:
      "DataMind AI works on machine learning, automation and analytics solutions for businesses and government projects."
  },
  {
    id: 28,
    name: "FinEdge Advisory",
    industry: "Finance and Accounting",
    location: "DIFC",
    distance: 15,
    minAge: 18,
    maxAge: 25,
    certificate: "experience letter",
    majors: ["finance", "accounting", "business"],
    interests: ["finance", "data analysis"],
    email: "hr@finedge.ae",
    phone: "+971 4 555 1200",
    website: "www.finedge.ae",
    description:
      "FinEdge Advisory supports businesses with financial planning, accounting, reporting and investment advisory services."
  },
  {
    id: 29,
    name: "BuildSmart Engineering",
    industry: "Engineering Services",
    location: "Sharjah Industrial Area",
    distance: 35,
    minAge: 18,
    maxAge: 25,
    certificate: "training certificate",
    majors: ["engineering", "mechanical engineering", "electrical engineering"],
    interests: ["operations", "research"],
    email: "intern@buildsmart.ae",
    phone: "+971 6 880 2211",
    website: "www.buildsmart.ae",
    description:
      "BuildSmart Engineering supports construction, project planning and technical operations for industrial clients."
  },
  {
    id: 30,
    name: "CarePlus Health Services",
    industry: "Healthcare Support",
    location: "Dubai Healthcare City",
    distance: 14,
    minAge: 18,
    maxAge: 25,
    certificate: "completion certificate",
    majors: ["health sciences", "psychology", "business"],
    interests: ["healthcare", "customer service", "research"],
    email: "internships@careplus.ae",
    phone: "+971 4 888 2233",
    website: "www.careplus.ae",
    description:
      "CarePlus Health Services supports healthcare administration, patient service and wellness-related projects."
  }
];

/* Search Logic */

let selectedCompany = null;
let latestStudentData = null;

const internshipSearchForm = document.getElementById("internshipSearchForm");
const companyResults = document.getElementById("companyResults");
const resultCount = document.getElementById("resultCount");

if (internshipSearchForm) {
  internshipSearchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const location = document.getElementById("studentLocation").value.trim();
    const distance = Number(document.getElementById("distance").value);
    const major = document.getElementById("major").value;
    const interest = document.getElementById("interest").value;
    const age = Number(document.getElementById("age").value);
    const certificate = document.getElementById("certificate").value;
    const studentName = document.getElementById("studentName").value.trim();

    latestStudentData = {
      location,
      distance,
      major,
      interest,
      age,
      certificate,
      studentName
    };

    const matchedCompanies = companies
      .filter(function (company) {
        const matchesDistance = company.distance <= distance;
        const matchesMajor =
          major === "high school" ||
          company.majors.includes(major);
        const matchesInterest =
          interest === "any interest" ||
          company.interests.includes(interest);
        const matchesAge = age >= company.minAge && age <= company.maxAge;

        const matchesCertificate =
          certificate === "any certificate" ||
          company.certificate === certificate;

        return (
          matchesDistance &&
          matchesMajor &&
          matchesInterest &&
          matchesAge &&
          matchesCertificate
        );
      })
      .sort(function (a, b) {
        return a.minAge - b.minAge || a.distance - b.distance;
      });

    displayCompanies(matchedCompanies);
  });
}

function displayCompanies(companyList) {
  if (!companyResults || !resultCount) return;

  companyResults.innerHTML = "";

  if (companyList.length === 0) {
    resultCount.textContent = "No matching companies found.";

    companyResults.innerHTML = `
      <div class="empty-state">
        <h3>No results found</h3>
        <p>Try selecting High School / Not Decided Yet, Any Interest, Any Certificate or increasing your distance.</p>
      </div>
    `;

    return;
  }

  resultCount.textContent = `${companyList.length} matching companies found.`;

  companyList.forEach(function (company) {
    const companyCard = document.createElement("div");
    companyCard.classList.add("company-card");

    companyCard.innerHTML = `
      <h3>${company.name}</h3>
      <p>${company.description}</p>

      <div class="company-tags">
        <span>${company.industry}</span>
        <span>${company.distance} km away</span>
        <span>Ages ${company.minAge}-${company.maxAge}</span>
        <span>${formatText(company.certificate)}</span>
        ${company.minAge <= 15 ? "<span>15-Year-Old Friendly</span>" : ""}
      </div>

      <div class="company-card-footer">
        <button class="primary-btn small-btn" onclick="openCompanyModal(${company.id})">
          View Details
        </button>
      </div>
    `;

    companyResults.appendChild(companyCard);
  });
}

/* Company Modal */

function openCompanyModal(companyId) {
  selectedCompany = companies.find(function (company) {
    return company.id === companyId;
  });

  if (!selectedCompany) return;

  document.getElementById("companyName").textContent = selectedCompany.name;
  document.getElementById("companyDescription").textContent = selectedCompany.description;
  document.getElementById("companyIndustry").textContent = selectedCompany.industry;
  document.getElementById("companyDistance").textContent = `${selectedCompany.distance} km`;
  document.getElementById("companyLocation").textContent = selectedCompany.location;
  document.getElementById("companyAgeLimit").textContent = `${selectedCompany.minAge}-${selectedCompany.maxAge} years`;
  document.getElementById("companyCertificate").textContent = formatText(selectedCompany.certificate);
  document.getElementById("companyEmail").textContent = selectedCompany.email;
  document.getElementById("companyPhone").textContent = selectedCompany.phone;
  document.getElementById("companyWebsite").textContent = selectedCompany.website;

  const companyModal = document.getElementById("companyModal");

  if (companyModal) {
    companyModal.classList.add("active");
  }
}

function closeCompanyModal() {
  const companyModal = document.getElementById("companyModal");

  if (companyModal) {
    companyModal.classList.remove("active");
  }
}

/* Gmail Pitch */

function generatePitchEmail() {
  if (!selectedCompany || !latestStudentData) {
    alert("Please complete your search details first.");
    return;
  }

  const subject = `Internship Opportunity Inquiry - ${latestStudentData.studentName}`;
  const studentField =
    latestStudentData.major === "high school"
      ? "as a high school student"
      : `related to ${formatText(latestStudentData.major)}`;
  const studentInterest =
    latestStudentData.interest === "any interest"
      ? "learning through beginner-friendly practical tasks"
      : formatText(latestStudentData.interest);

  const body = `Dear Hiring Team,

My name is ${latestStudentData.studentName}. I am currently looking for an internship opportunity ${studentField}.

I came across ${selectedCompany.name} through InternHigh and noticed that your work in ${selectedCompany.industry} aligns with my interest in ${studentInterest}.

I am ${latestStudentData.age} years old and I am interested in an internship where I can gain practical experience, contribute to real projects and develop my skills.

I also noticed that this opportunity may provide a ${formatText(selectedCompany.certificate)} after completion, which would be valuable for my learning and career growth.

I would be grateful if you could consider my profile for any suitable internship opportunities.

Kind regards,
${latestStudentData.studentName}
Location: ${latestStudentData.location}`;

  const gmailUrl =
    `https://mail.google.com/mail/?view=cm&fs=1` +
    `&to=${encodeURIComponent(selectedCompany.email)}` +
    `&su=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  window.open(gmailUrl, "_blank");
}

function formatText(text) {
  return text
    .split(" ")
    .map(function (word) {
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

/* Logout */

function logoutUser() {
  localStorage.removeItem("internHighUser");
  window.location.href = "index.html";
}

/* Doodle Background */

function createDoodleSVG(type) {
  const doodles = {
    squiggle: `
      <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <path class="doodle-stroke" d="M10 45 C20 20, 35 65, 45 40 S65 20, 72 45" />
      </svg>
    `,
    circle: `
      <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <circle class="doodle-stroke" cx="40" cy="40" r="18" />
      </svg>
    `,
    cross: `
      <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <path class="doodle-stroke" d="M28 28 L52 52" />
        <path class="doodle-stroke" d="M52 28 L28 52" />
      </svg>
    `,
    triangle: `
      <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <path class="doodle-stroke" d="M40 18 L60 56 L20 56 Z" />
      </svg>
    `,
    star: `
      <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <path class="doodle-stroke" d="M40 18 L40 62" />
        <path class="doodle-stroke" d="M18 40 L62 40" />
        <path class="doodle-stroke" d="M24 24 L56 56" />
        <path class="doodle-stroke" d="M56 24 L24 56" />
      </svg>
    `,
    wave: `
      <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <path class="doodle-stroke" d="M8 42 C16 28, 24 28, 32 42 S48 56, 56 42 S72 28, 72 42" />
      </svg>
    `,
    arrow: `
      <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <path class="doodle-stroke" d="M18 55 C28 45, 38 35, 56 24" />
        <path class="doodle-stroke" d="M46 22 L58 24 L54 36" />
      </svg>
    `,
    diamond: `
      <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <path class="doodle-stroke" d="M40 18 L58 40 L40 62 L22 40 Z" />
      </svg>
    `,
    ring: `
      <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <circle class="doodle-stroke" cx="40" cy="40" r="20" />
        <circle class="doodle-stroke" cx="40" cy="40" r="8" />
      </svg>
    `,
    blob: `
      <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <path class="doodle-fill-light" d="M22 32 C24 18, 42 14, 54 22 C66 30, 64 50, 52 58 C40 66, 22 60, 18 46 C16 40, 20 38, 22 32 Z" />
      </svg>
    `
  };

  return doodles[type];
}

function createDoodleBackground() {
  const doodleBackground = document.getElementById("doodleBackground");

  if (!doodleBackground) return;

  const doodleTypes = [
    "squiggle",
    "circle",
    "cross",
    "triangle",
    "star",
    "wave",
    "arrow",
    "diamond",
    "ring",
    "blob"
  ];

  doodleBackground.innerHTML = "";

  for (let i = 0; i < 24; i++) {
    const doodle = document.createElement("div");
    const type = doodleTypes[Math.floor(Math.random() * doodleTypes.length)];

    doodle.classList.add("doodle-item");
    doodle.innerHTML = createDoodleSVG(type);

    const size = Math.random() * 40 + 35;

    doodle.style.width = `${size}px`;
    doodle.style.height = `${size}px`;
    doodle.style.left = `${Math.random() * 100}vw`;
    doodle.style.top = `${Math.random() * 100}vh`;
    doodle.style.animationDuration = `${Math.random() * 18 + 18}s`;
    doodle.style.animationDelay = `${Math.random() * -30}s`;

    doodleBackground.appendChild(doodle);
  }
}

window.addEventListener("load", createDoodleBackground);