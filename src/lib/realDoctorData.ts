// Real doctor data extracted from ivfchandigarh.com

export const realSpecialties = [
  { 
    id: 1, 
    name: "IVF & Fertility", 
    description: "Reproductive Medicine & Assisted Reproductive Technology",
    doctorCount: 8,
    keywords: ["IVF", "fertility", "reproductive", "infertility"]
  },
  { 
    id: 2, 
    name: "Obstetrics & Gynecology", 
    description: "Women's Health & Pregnancy Care",
    doctorCount: 4,
    keywords: ["gynecology", "obstetrics", "women", "pregnancy"]
  },
  { 
    id: 3, 
    name: "Pediatrics & Neonatology", 
    description: "Child Health & Newborn Care",
    doctorCount: 2,
    keywords: ["pediatrics", "child", "neonatology", "newborn"]
  },
  { 
    id: 4, 
    name: "Surgery", 
    description: "General & Laparoscopic Surgery",
    doctorCount: 3,
    keywords: ["surgery", "laparoscopic", "general"]
  },
  { 
    id: 5, 
    name: "Urology", 
    description: "Urological Disorders & Male Fertility",
    doctorCount: 1,
    keywords: ["urology", "male fertility", "urological"]
  },
  { 
    id: 6, 
    name: "Other Specialties", 
    description: "Endocrinology, Dermatology, Psychology & More",
    doctorCount: 8,
    keywords: ["endocrinology", "dermatology", "psychology", "anesthesia"]
  }
];

export const realDoctors = [
  {
    id: 1,
    name: "Dr. Umesh N Jindal",
    specialty: "IVF & Fertility",
    designation: "Director & Senior Consultant - Jindal IVF",
    experience: 35,
    rating: 4.9,
    reviews: 1250,
    qualifications: ["MBBS", "MS", "Fellowship in IVF"],
    nextAvailable: "Today, 10:00 AM",
    consultationFee: 1500,
    location: "Main Branch - Sector 20D, Chandigarh",
    specializations: ["IVF", "ICSI", "Fertility Treatment", "Reproductive Medicine"],
    image: "https://api-stage.ivfchandigarh.com/storage/app/content/t_image/1741686264.jpg",
    about: "Pioneer in IVF treatment with over 35 years of experience. Established Jindal IVF in 1989 and has helped thousands of couples achieve parenthood."
  },
  {
    id: 2,
    name: "Dr. Sheetal Jindal",
    specialty: "IVF & Fertility",
    designation: "Senior Consultant",
    experience: 15,
    rating: 4.8,
    reviews: 820,
    qualifications: ["MBBS", "MD (Obstetrics & Gynecology)", "Fellowship (IFS)"],
    nextAvailable: "Tomorrow, 9:00 AM",
    consultationFee: 1200,
    location: "Main Branch - Sector 20D, Chandigarh",
    specializations: ["Reproductive Endocrinology", "Infertility Management", "Fetal Medicine", "Laparoscopic Surgery"],
    image: "https://api-stage.ivfchandigarh.com/storage/app/content/t_image/1741688831.jpg",
    about: "Senior consultant with expertise in reproductive endocrinology and genetic counseling. Completed Fellowship from Amity University and Indian Fertility Society."
  },
  {
    id: 3,
    name: "Dr. Anupam Gupta",
    specialty: "IVF & Fertility",
    designation: "Senior Consultant",
    experience: 15,
    rating: 4.7,
    reviews: 650,
    qualifications: ["MBBS", "DNB", "Fellowship in Reproductive Medicine"],
    nextAvailable: "Today, 2:00 PM",
    consultationFee: 1200,
    location: "Main Branch - Sector 20D, Chandigarh",
    specializations: ["Primary Infertility", "Secondary Infertility", "High-Risk Obstetrics", "3D Ultrasound"],
    image: "https://api-stage.ivfchandigarh.com/storage/app/content/t_image/1741687320.jpg",
    about: "Integral part of Jindal IVF since inception with over 15 years experience in managing infertility cases and high-risk obstetrics."
  },
  {
    id: 4,
    name: "Dr. Yash Bala",
    specialty: "IVF & Fertility",
    designation: "Visiting Consultant",
    experience: 20,
    rating: 4.8,
    reviews: 420,
    qualifications: ["MBBS", "MS", "Fellowship in Reproductive Medicine"],
    nextAvailable: "Tomorrow, 11:00 AM",
    consultationFee: 1000,
    location: "Main Branch - Sector 20D, Chandigarh",
    specializations: ["IVF", "ICSI", "Fertility Counseling", "Reproductive Surgery"],
    image: "https://api-stage.ivfchandigarh.com/storage/app/content/t_image/1741688967.jpg",
    about: "Visiting consultant with extensive experience in fertility treatments and reproductive surgery."
  },
  {
    id: 5,
    name: "Dr. Swati Verma",
    specialty: "IVF & Fertility",
    designation: "Senior Consultant",
    experience: 12,
    rating: 4.7,
    reviews: 380,
    qualifications: ["MBBS", "MS (Obstetrics & Gynecology)"],
    nextAvailable: "Today, 4:00 PM",
    consultationFee: 1000,
    location: "Main Branch - Sector 20D, Chandigarh",
    specializations: ["IVF", "Fertility Treatment", "Gynecological Surgery"],
    image: "https://api-stage.ivfchandigarh.com/storage/app/content/t_image/1741688569.jpg",
    about: "Senior consultant specializing in fertility treatments and gynecological procedures."
  },
  {
    id: 6,
    name: "Dr. Nidhi Sharma",
    specialty: "IVF & Fertility",
    designation: "Senior Consultant",
    experience: 10,
    rating: 4.6,
    reviews: 290,
    qualifications: ["MBBS", "MS (Obstetrics & Gynecology)"],
    nextAvailable: "Tomorrow, 3:00 PM",
    consultationFee: 1000,
    location: "Main Branch - Sector 20D, Chandigarh",
    specializations: ["Fertility Treatment", "Women's Health", "Reproductive Medicine"],
    image: "https://api-stage.ivfchandigarh.com/storage/app/content/t_image/1741688415.jpg",
    about: "Senior consultant with focus on fertility treatment and women's reproductive health."
  },
  {
    id: 7,
    name: "Dr. Sangeeta",
    specialty: "Other Specialties",
    designation: "Consultant - Medical Genetics",
    experience: 8,
    rating: 4.8,
    reviews: 180,
    qualifications: ["MBBS", "MD (Medical Genetics)"],
    nextAvailable: "Today, 11:00 AM",
    consultationFee: 800,
    location: "Main Branch - Sector 20D, Chandigarh",
    specializations: ["Medical Genetics", "Genetic Counseling", "Prenatal Diagnosis"],
    image: "https://api-stage.ivfchandigarh.com/storage/app/content/t_image/1741688066.jpg",
    about: "Medical genetics consultant providing genetic counseling and prenatal diagnosis services."
  },
  {
    id: 8,
    name: "Dr. Jaskaran Singh",
    specialty: "Pediatrics & Neonatology",
    designation: "Senior Consultant - Pediatrics & Neonatology",
    experience: 12,
    rating: 4.7,
    reviews: 520,
    qualifications: ["MBBS", "MD (Pediatrics)", "Fellowship in Neonatology"],
    nextAvailable: "Tomorrow, 10:00 AM",
    consultationFee: 900,
    location: "Main Branch - Sector 20D, Chandigarh",
    specializations: ["Pediatrics", "Neonatology", "Child Health", "Newborn Care"],
    image: "https://api-stage.ivfchandigarh.com/storage/app/content/t_image/1700465420.jpg",
    about: "Senior consultant specializing in pediatrics and neonatology with expertise in newborn care."
  },
  {
    id: 9,
    name: "Dr. Amitoz Baidwan",
    specialty: "Pediatrics & Neonatology",
    designation: "Consultant - Paediatric Cardiologist",
    experience: 8,
    rating: 4.8,
    reviews: 210,
    qualifications: ["MBBS", "MD (Pediatrics)", "DM (Pediatric Cardiology)"],
    nextAvailable: "Today, 3:00 PM",
    consultationFee: 1200,
    location: "Main Branch - Sector 20D, Chandigarh",
    specializations: ["Pediatric Cardiology", "Congenital Heart Disease", "Child Heart Care"],
    image: "https://api-stage.ivfchandigarh.com/storage/app/content/t_image/1741763747.jpg",
    about: "Consultant pediatric cardiologist specializing in congenital heart diseases in children."
  },
  {
    id: 10,
    name: "Dr. NS Sandhu",
    specialty: "Surgery",
    designation: "General, Laparoscopic & Pediatric Surgeon",
    experience: 18,
    rating: 4.7,
    reviews: 480,
    qualifications: ["MBBS", "MS (Surgery)", "Fellowship in Laparoscopy"],
    nextAvailable: "Tomorrow, 9:00 AM",
    consultationFee: 1100,
    location: "Main Branch - Sector 20D, Chandigarh",
    specializations: ["General Surgery", "Laparoscopic Surgery", "Pediatric Surgery"],
    image: "https://api-stage.ivfchandigarh.com/storage/app/content/t_image/1741773229.jpg",
    about: "Experienced surgeon specializing in general, laparoscopic, and pediatric surgical procedures."
  },
  {
    id: 11,
    name: "Dr. Ajay Aggarwal",
    specialty: "Surgery",
    designation: "Laparoscopic Surgeon",
    experience: 15,
    rating: 4.6,
    reviews: 360,
    qualifications: ["MBBS", "MS (Surgery)", "Fellowship in Laparoscopy"],
    nextAvailable: "Today, 1:00 PM",
    consultationFee: 1000,
    location: "Main Branch - Sector 20D, Chandigarh",
    specializations: ["Laparoscopic Surgery", "Minimally Invasive Surgery", "General Surgery"],
    image: "https://api-stage.ivfchandigarh.com/storage/app/content/t_image/1690785172.jpg",
    about: "Specialist in laparoscopic and minimally invasive surgical procedures."
  },
  {
    id: 12,
    name: "Dr. Karun Singla",
    specialty: "Urology",
    designation: "Urology Consultant",
    experience: 10,
    rating: 4.7,
    reviews: 280,
    qualifications: ["MBBS", "MS (Urology)", "MCh (Urology)"],
    nextAvailable: "Tomorrow, 2:00 PM",
    consultationFee: 1200,
    location: "Main Branch - Sector 20D, Chandigarh",
    specializations: ["Male Fertility", "Urological Disorders", "Kidney Stones", "Prostate Problems"],
    image: "https://api-stage.ivfchandigarh.com/storage/app/content/t_image/1700736568.png",
    about: "Urology consultant with expertise in male fertility and urological disorders."
  },
  {
    id: 13,
    name: "Dr. Gaurav Palikhe",
    specialty: "Other Specialties",
    designation: "Endocrinologist",
    experience: 8,
    rating: 4.6,
    reviews: 220,
    qualifications: ["MBBS", "MD (Medicine)", "DM (Endocrinology)"],
    nextAvailable: "Today, 5:00 PM",
    consultationFee: 1000,
    location: "Main Branch - Sector 20D, Chandigarh",
    specializations: ["Diabetes", "Thyroid Disorders", "Hormonal Imbalances", "PCOS"],
    image: "https://api-stage.ivfchandigarh.com/storage/app/content/t_image/1741764137.jpg",
    about: "Endocrinologist specializing in diabetes, thyroid disorders, and hormonal imbalances."
  },
  {
    id: 14,
    name: "Dr. Neha Singh",
    specialty: "Other Specialties",
    designation: "Dermatologist",
    experience: 6,
    rating: 4.5,
    reviews: 180,
    qualifications: ["MBBS", "MD (Dermatology)"],
    nextAvailable: "Tomorrow, 4:00 PM",
    consultationFee: 800,
    location: "Main Branch - Sector 20D, Chandigarh",
    specializations: ["Skin Care", "Hair Problems", "Cosmetic Dermatology", "Acne Treatment"],
    image: "https://api-stage.ivfchandigarh.com/storage/app/content/t_image/1741773714.jpg",
    about: "Dermatologist providing comprehensive skin care and cosmetic dermatology services."
  },
  {
    id: 15,
    name: "Dr. Ruby Ahuja",
    specialty: "Other Specialties",
    designation: "Psychology Consultant",
    experience: 5,
    rating: 4.8,
    reviews: 150,
    qualifications: ["MA (Psychology)", "M.Phil (Clinical Psychology)"],
    nextAvailable: "Today, 6:00 PM",
    consultationFee: 700,
    location: "Main Branch - Sector 20D, Chandigarh",
    specializations: ["Fertility Counseling", "Stress Management", "Depression", "Anxiety"],
    image: "https://api-stage.ivfchandigarh.com/storage/app/content/t_image/1741774241.jpg",
    about: "Psychology consultant specializing in fertility counseling and mental health support."
  }
];

export const getFilteredDoctors = (searchTerm: string, specialty: string) => {
  return realDoctors.filter(doctor => {
    const matchesSearch = !searchTerm || 
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specializations.some(spec => spec.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesSpecialty = specialty === "All Specialties" || doctor.specialty === specialty;
    
    return matchesSearch && matchesSpecialty;
  });
};

export const getSpecialtyNames = () => {
  return ["All Specialties", ...realSpecialties.map(spec => spec.name)];
};