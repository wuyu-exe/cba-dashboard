import { useState } from 'react';
import Hero from './components/Hero';
import BeforeYouBegin from './components/BeforeYouBegin';
import StepAccordion from './components/StepAccordion';
import WorkInPractice from './components/WorkInPractice';
import ResourceLibrary from './components/ResourceLibrary';
import Footer from './components/Footer';
import GlossaryModal from './components/GlossaryModal';
import TemplateModal from './components/TemplateModal';
import GlossaryText from './components/GlossaryText';
import InfoPage from './components/InfoPage';
import { steps } from './data/dashboardContent';
import styles from './App.module.css';

export default function App() {
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [activeTemplate, setActiveTemplate] = useState(null);
  const [openStep, setOpenStep] = useState(null);
  const [activeInfoPage, setActiveInfoPage] = useState(null);

  const openInfoPage = (pageId) => {
    setActiveInfoPage(pageId);
    window.scrollTo(0, 0);
  };

  const returnToHome = () => {
    setActiveInfoPage(null);
    window.scrollTo(0, 0);
  };

  const returnToSection = (sectionId) => {
    setActiveInfoPage(null);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  };

  return (
    <div className={styles.app}>
      {activeInfoPage ? (
        <InfoPage
          pageId={activeInfoPage}
          onBack={returnToHome}
          onGlossaryOpen={() => setGlossaryOpen(true)}
          onGoToSteps={() => returnToSection('steps')}
          onGoToResources={() => returnToSection('resources')}
        />
      ) : (
        <>
          <Hero
            onGlossaryOpen={() => setGlossaryOpen(true)}
            onOpenInfoPage={openInfoPage}
          />

          <BeforeYouBegin onOpenInfoPage={openInfoPage} />

          <section className={styles.stepsSection} id="steps">
            <div className={styles.container}>
              <div className={styles.stepsIntro}>
                <div>
                  <p className={styles.sectionLabel}><GlossaryText>The CBA process</GlossaryText></p>
                  <h2 className={styles.sectionHeading}>Six steps to a strong agreement</h2>
                  <p className={styles.sectionSubtext}>
                    <GlossaryText>Work through each step in order. Expand a step to access professional guidance, role-specific checklists, and working templates.</GlossaryText>
                  </p>
                </div>
                <aside className={styles.glossaryHint}>
                  <span>Glossary tip</span>
                  <p>Select any blue term, such as <GlossaryText>Monitoring Committee</GlossaryText>, for a definition.</p>
                </aside>
              </div>

              <ol className={styles.processRail} aria-label="Six-step CBA process">
                {steps.map((step) => (
                  <li key={step.id} style={{ '--step-color': step.color }}>
                    <span>{step.number}</span>
                    <strong>{step.title}</strong>
                  </li>
                ))}
              </ol>

              <div className={styles.stepList}>
                {steps.map((step) => (
                  <StepAccordion
                    key={step.id}
                    step={step}
                    isOpen={openStep === step.id}
                    onToggle={() => setOpenStep(openStep === step.id ? null : step.id)}
                    onOpenTemplate={setActiveTemplate}
                  />
                ))}
              </div>
            </div>
          </section>

          <WorkInPractice />

          <ResourceLibrary onOpenTemplate={setActiveTemplate} />

          <Footer onGlossaryOpen={() => setGlossaryOpen(true)} />
        </>
      )}

      {glossaryOpen && (
        <GlossaryModal onClose={() => setGlossaryOpen(false)} />
      )}

      {activeTemplate && (
        <TemplateModal
          templateId={activeTemplate}
          onClose={() => setActiveTemplate(null)}
        />
      )}
    </div>
  );
}
