const mongoose = require('mongoose');
const Service = require('./models/Service');

mongoose.connect('mongodb://127.0.0.1:27017/medical-app')
  .then(() => console.log('MongoDB connected for seeding'))
  .catch(err => console.error('MongoDB connection error:', err));

const medicalServices = [
  {
    name: "General Consultation",
    description: "Routine check-up with a general practitioner for overall health assessment.",
    price: 500,
    category: "General",
    image: "https://images.unsplash.com/photo-1505751172107-5739a00726b5?auto=format&fit=crop&w=800&q=80",
    duration: "30 mins",
    rating: 4.9
  },
  {
    name: "Cardiology Screening",
    description: "Comprehensive heart health evaluation including ECG and specialist consultation.",
    price: 2500,
    category: "Specialist",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    duration: "45 mins",
    rating: 4.8
  },
  {
    name: "Full Body Blood Test",
    description: "Extensive laboratory analysis of blood markers to monitor internal health.",
    price: 1200,
    category: "Diagnostic",
    image: "https://images.unsplash.com/photo-1579154273151-57fe649c0993?auto=format&fit=crop&w=800&q=80",
    duration: "15 mins",
    rating: 4.7
  },
  {
    name: "Dermatology Consultation",
    description: "Expert evaluation of skin conditions and personalized treatment plans.",
    price: 800,
    category: "Specialist",
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=800&q=80",
    duration: "30 mins",
    rating: 4.9
  },
  {
    name: "Emergency ER Triage",
    description: "Immediate medical assessment and stabilization for urgent health issues.",
    price: 1500,
    category: "Emergency",
    image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=800&q=80",
    duration: "Immediate",
    rating: 5.0
  },
  {
    name: "Pediatric Wellness Check",
    description: "Specialized healthcare for infants, children, and adolescents.",
    price: 600,
    category: "General",
    image: "https://images.unsplash.com/photo-1581594632702-f2213d9b4cc3?auto=format&fit=crop&w=800&q=80",
    duration: "40 mins",
    rating: 4.8
  }
];

const seedDB = async () => {
  await Service.deleteMany({});
  await Service.insertMany(medicalServices);
  console.log('Database Seeded with Medical Services');
  mongoose.connection.close();
};

seedDB();
