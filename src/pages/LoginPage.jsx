import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log("Giriş cəhdi:", data);
    // Saxta bilet (token) yaradırıq
    localStorage.setItem('token', 'fake-token-123');
    // Dashboard-a göndəririk
    navigate('/dashboard');
  };

  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h2>Giriş Et</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <input {...register('email', { required: "Email mütləqdir" })} placeholder="Email" />
          {errors.email && <p style={{color: 'red'}}>{errors.email.message}</p>}
        </div>
        <br />
        <div>
          <input {...register('password', { required: "Şifrə mütləqdir" })} type="password" placeholder="Şifrə" />
          {errors.password && <p style={{color: 'red'}}>{errors.password.message}</p>}
        </div>
        <br />
        <button type="submit">Giriş Et</button>
      </form>
      <p>Hesabınız yoxdur? <Link to="/register">Qeydiyyatdan keçin</Link></p>
    </div>
  );
};

export default LoginPage;