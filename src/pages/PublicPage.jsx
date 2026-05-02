import { Link } from 'react-router-dom';

const PublicPage = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Üst Menyü (Navbar) */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '1rem 2rem',
        background: '#f4f4f4',
        borderBottom: '1px solid #ddd'
      }}>
        <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Mənim Layihəm</div>
        <div>
          <Link to="/login" style={{ marginRight: '15px', textDecoration: 'none', color: '#333' }}>Giriş</Link>
          <Link to="/register" style={{
            textDecoration: 'none',
            background: '#007bff',
            color: 'white',
            padding: '8px 15px',
            borderRadius: '5px'
          }}>Qeydiyyat</Link>
        </div>
      </nav>

      {/* Ana Səhifənin Kontenti */}
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>Xoş gəlmisiniz!</h1>
        <p>Bu hər kəsə açıq olan (Public) ana səhifədir.</p>
        <p>Zəhmət olmasa sistemdən tam istifadə etmək üçün qeydiyyatdan keçin.</p>
      </div>
    </div>
  );
};

export default PublicPage;