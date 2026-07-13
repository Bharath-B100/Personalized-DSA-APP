import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import api from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import toast from 'react-hot-toast';

export const OnboardingWizard = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    skillLevel: 'Beginner',
    dailyStudyMinutes: 30,
    weakTopics: [],
    javaFocusLevel: 'Interview_Prep'
  });
  
  const navigate = useNavigate();
  const loadUser = useAuthStore(state => state.loadUser);

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async () => {
    try {
      await api.post('/users/profile/setup', formData);
      await loadUser(); // Refresh profile state
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
      toast.error('Failed to save profile');
    }
  };

  return (
    <div className="flex-center" style={{ height: '100vh', padding: '1rem' }}>
      <Card style={{ maxWidth: '600px', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 className="text-gradient">Player Creation</h2>
          <p className="text-muted">Step {step} of 3</p>
        </div>

        {step === 1 && (
          <div className="animate-fade-in">
            <h3 style={{ marginBottom: '1rem' }}>What is your current skill level?</h3>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {['Beginner', 'Intermediate', 'Advanced'].map(level => (
                <Button 
                  key={level}
                  variant={formData.skillLevel === level ? 'primary' : 'secondary'}
                  onClick={() => setFormData({ ...formData, skillLevel: level })}
                  style={{ flex: 1 }}
                >
                  {level}
                </Button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
            <h3 style={{ marginBottom: '1rem' }}>How much time can you commit daily?</h3>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {[30, 60, 120].map(mins => (
                <Button 
                  key={mins}
                  variant={formData.dailyStudyMinutes === mins ? 'primary' : 'secondary'}
                  onClick={() => setFormData({ ...formData, dailyStudyMinutes: mins })}
                  style={{ flex: 1 }}
                >
                  {mins} mins
                </Button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in">
            <h3 style={{ marginBottom: '1rem' }}>What's your primary focus?</h3>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {['Syntax', 'DSA_Only', 'Interview_Prep'].map(focus => (
                <Button 
                  key={focus}
                  variant={formData.javaFocusLevel === focus ? 'primary' : 'secondary'}
                  onClick={() => setFormData({ ...formData, javaFocusLevel: focus })}
                  style={{ flex: 1 }}
                >
                  {focus.replace('_', ' ')}
                </Button>
              ))}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem' }}>
          <Button variant="ghost" disabled={step === 1} onClick={handleBack}>Back</Button>
          {step < 3 ? (
            <Button onClick={handleNext}>Next</Button>
          ) : (
            <Button onClick={handleSubmit}>Complete Setup</Button>
          )}
        </div>
      </Card>
    </div>
  );
};
