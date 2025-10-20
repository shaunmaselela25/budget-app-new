import React from 'react';
import { useNavigate } from 'react-router-dom';
import WarmBlueIcon from '../components/WarmBlueIcon';

export default function Splash() {
  const navigate = useNavigate();

  React.useEffect(() => {
    setTimeout(() => navigate('/home'), 1500);
  }, [navigate]);

  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-white">
      <WarmBlueIcon size={80} />
      <h1 className="fw-bold mt-3" style={{ color: '#4A90E2' }}>Budget</h1>
    </div>
  );
}