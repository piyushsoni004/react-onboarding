import React, { useState } from 'react';
import Step1 from './components/Step1';
import Step2 from './components/Step2';
import Step3 from './components/Step3';
import Step4 from './components/Step4';
import Step5 from './components/Step5';
import Step6 from './components/Step6';
import Dashboard from './components/dashboard';

export default function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [showDashboard, setShowDashboard] = useState(false);

  const nextPage = () => setStep(prev => prev + 1);
  const prevPage = () => setStep(prev => prev - 1);

  if (showDashboard) {
    return <Dashboard formData={formData} />;
  }

  switch(step) {
    case 1:
      return <Step1 formData={formData} setFormData={setFormData} nextPage={nextPage} />;
    case 2:
      return <Step2 formData={formData} setFormData={setFormData} nextPage={nextPage} prevPage={prevPage} />;
    case 3:
      return <Step3 formData={formData} setFormData={setFormData} nextPage={nextPage} prevPage={prevPage} />;
    case 4:
      return <Step4 formData={formData} setFormData={setFormData} nextPage={nextPage} prevPage={prevPage} />;
    case 5:
      return <Step5 formData={formData} setFormData={setFormData} nextPage={nextPage} prevPage={prevPage} />;
    case 6:
      return <Step6 formData={formData} setShowDashboard={setShowDashboard} />;
    default:
      return <div>End of form</div>;
  }
}
