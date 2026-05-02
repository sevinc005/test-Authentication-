import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token'); // Bileti silirik
    navigate('/login'); // Bayıra atırıq
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Xoş gəldiniz! Dashboard-dasınız.</h1>
      <button onClick={handleLogout} style={{ marginTop: '20px', padding: '10px', cursor: 'pointer' }}>
        Sistemdən Çıxış Et
      </button>
    </div>
  );
};

export default Dashboard;