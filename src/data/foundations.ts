export type SupportType = 'Scholarship' | 'Coaching' | 'Hostel' | 'Mentoring';

export interface Foundation {
  id: string;
  name: string;
  district: string;
  location: string;
  supportTypes: SupportType[];
  classesSupported: number[];
  about: string;
  eligibility: string;
  documents: string[];
  deadlines?: string;
  contactPerson: string;
  phone: string;
  email: string;
}

export const districts = [
  'Chennai',
  'Coimbatore',
  'Madurai',
  'Tiruchirappalli',
  'Salem',
  'Tirunelveli',
  'Erode',
  'Vellore',
  'Thoothukudi',
  'Thanjavur',
  'Dindigul',
  'Kancheepuram',
  'Tiruvannamalai',
  'Cuddalore',
  'Villupuram',
];

export const supportTypes: SupportType[] = ['Scholarship', 'Coaching', 'Hostel', 'Mentoring'];

export const classOptions = [8, 9, 10, 11, 12];

export const foundations: Foundation[] = [
  {
    id: '1',
    name: 'Tamil Nadu Education Trust',
    district: 'Chennai',
    location: 'T. Nagar, Chennai',
    supportTypes: ['Scholarship', 'Coaching', 'Mentoring'],
    classesSupported: [10, 11, 12],
    about: 'Tamil Nadu Education Trust has been supporting government school students for over 20 years. We focus on providing quality coaching for board exams and competitive entrance tests.',
    eligibility: 'Students from government schools with family income below ₹2 lakhs per annum. Must have scored above 70% in previous class.',
    documents: ['School ID card', 'Income certificate', 'Ration card', 'Previous year mark sheet'],
    deadlines: 'Applications open in June every year',
    contactPerson: 'Mr. Rajesh Kumar',
    phone: '+91 98765 43210',
    email: 'info@tneducationtrust.org',
  },
  {
    id: '2',
    name: 'Vidya Daan Foundation',
    district: 'Coimbatore',
    location: 'RS Puram, Coimbatore',
    supportTypes: ['Hostel', 'Coaching', 'Scholarship'],
    classesSupported: [8, 9, 10, 11, 12],
    about: 'Vidya Daan Foundation provides residential coaching facilities for rural students. Our hostel can accommodate 200 students with free food and lodging.',
    eligibility: 'Rural government school students. Priority given to first-generation learners and students from agricultural families.',
    documents: ['Community certificate', 'Income certificate', 'School bonafide', 'Aadhaar card'],
    deadlines: 'Admission in April-May',
    contactPerson: 'Mrs. Lakshmi Sundaram',
    phone: '+91 94433 21098',
    email: 'admissions@vidyadaan.org',
  },
  {
    id: '3',
    name: 'Kalvi Karangal',
    district: 'Madurai',
    location: 'Anna Nagar, Madurai',
    supportTypes: ['Scholarship', 'Mentoring'],
    classesSupported: [11, 12],
    about: 'Kalvi Karangal focuses on higher secondary students preparing for medical and engineering entrance exams. We provide monthly scholarships and one-on-one mentoring.',
    eligibility: 'Class 11 and 12 students from government schools aspiring for professional courses. Must clear aptitude test.',
    documents: ['School ID', 'Parent income proof', 'Mark sheets', 'Aptitude test score'],
    contactPerson: 'Dr. Anand Krishnan',
    phone: '+91 90876 54321',
    email: 'mentor@kalvikarangal.in',
  },
  {
    id: '4',
    name: 'Bright Future Academy',
    district: 'Salem',
    location: 'Five Roads, Salem',
    supportTypes: ['Coaching', 'Mentoring'],
    classesSupported: [8, 9, 10],
    about: 'Bright Future Academy provides free weekend coaching for middle school students. We focus on building strong fundamentals in Maths and Science.',
    eligibility: 'Open to all government school students in Salem district.',
    documents: ['School ID card', 'Parent consent form'],
    contactPerson: 'Mr. Senthil Raja',
    phone: '+91 87654 32109',
    email: 'contact@brightfutureacademy.org',
  },
  {
    id: '5',
    name: 'Thiruvalluvar Educational Foundation',
    district: 'Tiruchirappalli',
    location: 'Srirangam, Trichy',
    supportTypes: ['Scholarship', 'Hostel', 'Coaching', 'Mentoring'],
    classesSupported: [9, 10, 11, 12],
    about: 'A comprehensive support foundation offering complete educational support including hostel, coaching, scholarships, and career mentoring for underprivileged students.',
    eligibility: 'Students from BPL families studying in government schools. Interview-based selection.',
    documents: ['BPL card', 'School certificates', 'Income certificate', 'Aadhaar of student and parents'],
    deadlines: 'Rolling admissions throughout the year',
    contactPerson: 'Mrs. Kavitha Raman',
    phone: '+91 98765 12345',
    email: 'apply@thiruvalluvarfoundation.org',
  },
  {
    id: '6',
    name: 'Rural Youth Empowerment Trust',
    district: 'Tirunelveli',
    location: 'Palayamkottai, Tirunelveli',
    supportTypes: ['Scholarship', 'Mentoring'],
    classesSupported: [10, 11, 12],
    about: 'Focused on empowering rural youth through education. We provide scholarships for higher studies and connect students with professional mentors.',
    eligibility: 'Students from villages in Tirunelveli district with good academic record.',
    documents: ['Village certificate', 'Mark sheets', 'School recommendation letter'],
    contactPerson: 'Mr. Murugan S',
    phone: '+91 94445 67890',
    email: 'ryet.nellai@gmail.com',
  },
  {
    id: '7',
    name: 'Arul Jothi Coaching Centre',
    district: 'Vellore',
    location: 'Gandhi Nagar, Vellore',
    supportTypes: ['Coaching'],
    classesSupported: [10, 11, 12],
    about: 'Free coaching centre specializing in board exam preparation. Expert teachers from reputed schools volunteer to teach on weekends.',
    eligibility: 'Any government school student in Vellore district.',
    documents: ['School ID card'],
    contactPerson: 'Prof. Natarajan',
    phone: '+91 91234 56789',
    email: 'aruljothi.vellore@yahoo.com',
  },
  {
    id: '8',
    name: 'Kovai Girls Education Fund',
    district: 'Coimbatore',
    location: 'Gandhipuram, Coimbatore',
    supportTypes: ['Scholarship', 'Mentoring'],
    classesSupported: [8, 9, 10, 11, 12],
    about: 'Exclusively supports girl students from government schools. Provides scholarships, school supplies, and connects girls with women professionals as mentors.',
    eligibility: 'Girl students from government schools in Coimbatore district.',
    documents: ['School bonafide', 'Aadhaar card', 'Parent income certificate'],
    deadlines: 'August every year',
    contactPerson: 'Mrs. Priya Venkatesh',
    phone: '+91 98432 10987',
    email: 'support@kovaigirls.org',
  },
];
