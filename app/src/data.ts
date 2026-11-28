export type Category = 'Academic' | 'English' | 'Skills & IT' | 'Freelancing' | 'Jobs';

export interface Course {
  id: number;
  title: string;
  subtitle: string;
  category: Category;
  price: number;
  oldPrice: number;
  students: string;
  rating: number;
  lessons: number;
  art: string; // flat SVG illustration key
  bestseller?: boolean;
}

export const COURSES: Course[] = [
  { id: 1, title: 'HSC 2027 ICT Batch', subtitle: 'Complete syllabus from 2nd year, board-exam focused', category: 'Academic', price: 2250, oldPrice: 3000, students: '12.4k', rating: 4.8, lessons: 96, art: 'ict', bestseller: true },
  { id: 2, title: 'SSC 2026 Science Batch', subtitle: 'Physics, chemistry, biology & higher math, fully covered', category: 'Academic', price: 2750, oldPrice: 3900, students: '18.2k', rating: 4.9, lessons: 120, art: 'science', bestseller: true },
  { id: 3, title: 'Class 8 Online Batch 2026', subtitle: 'Continuing the success of 300k+ students nationwide', category: 'Academic', price: 2500, oldPrice: 2750, students: '9.6k', rating: 4.7, lessons: 84, art: 'math' },
  { id: 4, title: 'Python Programming', subtitle: 'The friendliest programming language for jobs & careers', category: 'Skills & IT', price: 2250, oldPrice: 2500, students: '7.8k', rating: 4.8, lessons: 64, art: 'python', bestseller: true },
  { id: 5, title: 'Freelancing with Graphic Design', subtitle: 'Industry-standard design skills that earn in dollars', category: 'Freelancing', price: 1950, oldPrice: 2500, students: '11.3k', rating: 4.8, lessons: 72, art: 'design' },
  { id: 6, title: 'IELTS by Munzereen Shahid', subtitle: 'Band 7+ strategy from the most-loved IELTS mentor', category: 'English', price: 3000, oldPrice: 4500, students: '15.1k', rating: 4.9, lessons: 48, art: 'ielts', bestseller: true },
  { id: 7, title: 'Spoken English at Home', subtitle: 'From grammar basics to confident, fluent conversation', category: 'English', price: 1450, oldPrice: 1850, students: '21.5k', rating: 4.7, lessons: 56, art: 'speaking' },
  { id: 8, title: 'Video Editing with Premiere Pro', subtitle: 'Professional editing & storytelling, guided by experts', category: 'Skills & IT', price: 1050, oldPrice: 1500, students: '8.9k', rating: 4.6, lessons: 40, art: 'video' },
  { id: 9, title: 'Freelancing with WordPress', subtitle: 'Build client websites with zero coding knowledge', category: 'Freelancing', price: 1950, oldPrice: 2500, students: '6.4k', rating: 4.7, lessons: 52, art: 'web' },
  { id: 10, title: 'BCS Preliminary Preparation', subtitle: 'Full-syllabus prep with daily MCQ & model tests', category: 'Jobs', price: 2250, oldPrice: 3000, students: '13.7k', rating: 4.8, lessons: 88, art: 'bcs' },
];

export const CATEGORIES: { label: string; bn: string; count: string; art: string }[] = [
  { label: 'Academic Batches', bn: 'ক্লাস ৬–১২', count: '24 batches', art: 'academic' },
  { label: 'Skills & IT', bn: 'স্কিলস ও আইটি', count: '38 courses', art: 'skills' },
  { label: 'English', bn: 'ইংলিশ', count: '19 courses', art: 'english' },
  { label: 'Admission', bn: 'ভর্তি পরীক্ষা', count: '12 courses', art: 'admission' },
  { label: 'BCS & Jobs', bn: 'চাকরি প্রস্তুতি', count: '9 courses', art: 'jobs' },
  { label: 'Islamic Studies', bn: 'ইসলামিক শিক্ষা', count: '7 courses', art: 'islamic' },
];

export const FEATURES = [
  { title: '10 live classes weekly', desc: 'Learn live with the country\u2019s best teachers and university toppers — ask, answer, interact.', art: 'live' },
  { title: 'Printed Masterbook', desc: 'A printed Masterbook plus extra notes delivered to your doorstep, included with every batch.', art: 'book' },
  { title: 'Unlimited MCQ practice', desc: 'Daily quizzes, a giant MCQ bank and full model tests to find and fix your weak spots.', art: 'mcq' },
  { title: 'Missed a class? No issue', desc: 'Every class is recorded. Rewatch anytime, download notes, learn at your own pace.', art: 'recorded' },
  { title: 'TenTen — 24/7 study partner', desc: 'Your AI doubt-solver answers tough questions and helps you prep for exams round the clock.', art: 'tenten' },
  { title: 'National ranking', desc: 'Compete with students across the country in exams and see exactly where you stand.', art: 'rank' },
];

export const TESTIMONIALS = [
  { name: 'Nusrat Jahan', role: 'SSC 2026 · Dhaka', quote: 'The live classes feel like sitting in the front bench. I went from barely passing math to scoring 92 in the model test.', stars: 5 },
  { name: 'Tanvir Ahmed', role: 'Freelancing with Graphic Design', quote: 'Finished the course in 3 months, opened a Fiverr account, and now I earn more than my father\u2019s monthly salary.', stars: 5 },
  { name: 'Farhana Karim', role: 'IELTS Batch · Chattogram', quote: 'Munzereen ma\u2019am\u2019s strategy sessions made IELTS feel easy. Got Band 7.5 on my first attempt.', stars: 5 },
];

export const FAQS = [
  { q: 'How do I join a live class?', a: 'After you enroll in a batch, your class schedule appears on your dashboard and in the mobile app. Join with one tap — a reminder is sent 15 minutes before every class starts.' },
  { q: 'What if I miss a live class?', a: 'Nothing to worry about. Every live class is recorded and uploaded within a few hours, so you can watch (and rewatch) anytime, even without an internet connection if you download it.' },
  { q: 'How does TenTen doubt-solving work?', a: 'TenTen is your 24/7 AI study partner. Snap a photo of a problem or type your question, and it walks you through the solution step by step — for any subject in your batch.' },
  { q: 'Do I get physical books?', a: 'Yes. Academic batches include the printed Masterbook and extra notes, delivered free to your home anywhere in Bangladesh.' },
  { q: 'Can I get a refund after enrolling?', a: 'Yes — if you cancel within 7 days of enrollment and have attended fewer than 3 classes, you get a full refund, no questions asked.' },
];
