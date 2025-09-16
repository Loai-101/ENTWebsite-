import React, { useState, useEffect } from 'react';
import OptimizedImage from '../../components/OptimizedImage';
import './Team.css';

const Team = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => {
    // Set visible immediately when component mounts
    setIsVisible(true);
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('team');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "ENT Specialist",
      experience: "12 years",
      description: "Dr. Sarah specializes in comprehensive ENT care and advanced diagnostic techniques. She is known for her expertise in hearing disorders and patient-centered care.",
      skills: ["Hearing Assessment", "Sinus Treatment", "Allergy Management", "ENT Surgery", "Voice Disorders", "Patient Education"],
      image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216185/d206ac53273ccf64b50c776db6d333692fe4a0e0-1920x1280_lqh5zq.jpg"
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "ENT Surgeon",
      experience: "15 years",
      description: "Dr. Michael is a leading ENT surgeon with expertise in complex head and neck surgeries and advanced surgical techniques for ENT conditions.",
      skills: ["Sinus Surgery", "Tonsillectomy", "Ear Surgery", "Throat Surgery", "Head & Neck Surgery", "Minimally Invasive Surgery"],
      image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756215713/898905_gdo9db.jpg"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "Speech-Language Pathologist",
      experience: "10 years",
      description: "Dr. Emily is passionate about treating voice and speech disorders through advanced therapy techniques and personalized treatment plans.",
      skills: ["Voice Therapy", "Speech Therapy", "Swallowing Therapy", "Communication Training", "Voice Disorders", "Language Therapy"],
      image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216190/vsm_1277540215_k6i0jh.jpg"
    },
    {
      id: 4,
      name: "Dr. David Thompson",
      specialty: "Head & Neck Surgeon",
      experience: "18 years",
      description: "Dr. David is a highly skilled surgeon specializing in head and neck surgery and advanced reconstructive procedures.",
      skills: ["Tumor Removal", "Reconstructive Surgery", "Thyroid Surgery", "Parathyroid Surgery", "Head & Neck Cancer", "Microvascular Surgery"],
      image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756215714/Alex_in_the_surgery_at_Munro_Dental_eawjzy.webp"
    },
    {
      id: 5,
      name: "Dr. Lisa Park",
      specialty: "Pediatric ENT Specialist",
      experience: "8 years",
      description: "Dr. Lisa creates a compassionate environment for children with ENT conditions while providing excellent care and family education.",
      skills: ["Child Hearing Issues", "Child-Friendly Care", "Family Education", "Speech Development", "Pediatric ENT Surgery", "Growth Monitoring"],
      image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216187/Signs-Good-Dentist_zmorau.jpg"
    },
    {
      id: 6,
      name: "Dr. Robert Wilson",
      specialty: "ENT Imaging Specialist",
      experience: "14 years",
      description: "Dr. Robert specializes in advanced ENT imaging techniques and diagnostic procedures to provide accurate ENT assessments.",
      skills: ["CT Scans", "MRI Imaging", "Endoscopy", "Ultrasound", "Diagnostic Procedures", "Advanced ENT Diagnostics"],
      image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216191/How-Often-Should-I-See-the-Dentist-scaled_etmpkb.jpg"
    },
    {
      id: 7,
      name: "Dr. Amanda Foster",
      specialty: "Audiologist",
      experience: "11 years",
      description: "Dr. Amanda is an expert in hearing assessment and hearing aid services, helping patients maintain optimal hearing health.",
      skills: ["Hearing Tests", "Hearing Aid Fitting", "Tinnitus Treatment", "Balance Assessment", "Hearing Conservation", "Audiological Testing"],
      image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216190/vsm_1277540215_k6i0jh.jpg"
    },
    {
      id: 8,
      name: "Dr. James Martinez",
      specialty: "Sleep Medicine Specialist",
      experience: "16 years",
      description: "Dr. James specializes in sleep medicine and ENT-related sleep disorders, helping patients improve their sleep quality and overall health.",
      skills: ["Sleep Apnea Treatment", "CPAP Management", "Sleep Studies", "Snoring Treatment", "Sleep Disorders", "Lifestyle Counseling"],
      image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216183/dental-associate-job-1170x780_ipoxli.jpg"
    }
  ];

  const openPopup = (doctor) => {
    setSelectedDoctor(doctor);
  };

  const closePopup = () => {
    setSelectedDoctor(null);
  };

  return (
    <div className="team-page">
      <section id="team" className={`team ${isVisible ? 'team-visible' : ''}`}>
        <div className="team-container">
          <div className="team-header">
            <h2 className="team-title">Meet Our Team</h2>
            <p className="team-subtitle">
              Experienced ENT specialists dedicated to your ear, nose, and throat health
            </p>
          </div>
          
          <div className="team-content">
            <div className="doctors-grid">
              {doctors.map((doctor, index) => (
                <div 
                  key={doctor.id}
                  className="doctor-card"
                  onClick={() => openPopup(doctor)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="doctor-image">
                    {doctor.image.startsWith('http') ? (
                      <OptimizedImage 
                        src={doctor.image} 
                        alt={doctor.name}
                        className="doctor-avatar-image"
                        lazy={true}
                      />
                    ) : (
                      <span className="doctor-avatar">{doctor.image}</span>
                    )}
                  </div>
                  
                  <div className="doctor-info">
                    <h3 className="doctor-name">{doctor.name}</h3>
                    <p className="doctor-specialty">{doctor.specialty}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Popup */}
      {selectedDoctor && (
        <div className="doctor-popup-overlay" onClick={closePopup}>
          <div className="doctor-popup" onClick={(e) => e.stopPropagation()}>
            <button className="popup-close-btn" onClick={closePopup}>×</button>
            
            <div className="popup-content">
                             <div className="popup-header">
                 {selectedDoctor.image.startsWith('http') ? (
                   <img 
                     src={selectedDoctor.image} 
                     alt={selectedDoctor.name}
                     className="popup-avatar-image"
                   />
                 ) : (
                   <span className="popup-avatar">{selectedDoctor.image}</span>
                 )}
                 <h3 className="popup-name">{selectedDoctor.name}</h3>
                 <p className="popup-specialty">{selectedDoctor.specialty}</p>
               </div>
              
              <div className="popup-details">
                <div className="popup-experience">
                  <h4>Experience</h4>
                  <p>{selectedDoctor.experience}</p>
                </div>
                
                <div className="popup-description">
                  <h4>About</h4>
                  <p>{selectedDoctor.description}</p>
                </div>
                
                <div className="popup-skills">
                  <h4>Specializations</h4>
                  <div className="skills-grid">
                    {selectedDoctor.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Team;
