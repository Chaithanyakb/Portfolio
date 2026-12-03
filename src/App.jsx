import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import Toast from './components/Toast';

export default function App() {
  const [activeProjectModal, setActiveProjectModal] = useState(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '' });

  const showToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => {
      setToast({ visible: false, message: '' });
    }, 2800);
  };

  return (
    <div className="portfolio-app">
      {/* Navigation */}
      <Navbar onOpenResume={() => setResumeModalOpen(true)} />

      {/* Main Content */}
      <main>
        <Hero
          onOpenResume={() => setResumeModalOpen(true)}
          onShowToast={showToast}
        />

        <About />

        <Skills />

        <Projects
          onOpenProjectModal={(id) => setActiveProjectModal(id)}
        />

        <Education />

        <Certifications />

        <Contact onShowToast={showToast} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Architecture Modal */}
      <ProjectModal
        projectId={activeProjectModal}
        onClose={() => setActiveProjectModal(null)}
      />

      {/* Clean Resume Modal (Print/PDF Ready) */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

      {/* Feedback Toast */}
      <Toast
        message={toast.message}
        visible={toast.visible}
      />
    </div>
  );
}
