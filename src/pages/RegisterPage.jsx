import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';

// Qeydiyyat üçün yoxlama qaydaları
const registerSchema = z.object({
  username: z.string().min(3, "Ad ən az 3 simvol olmalıdır"),
  email: z.string().email("Düzgün email yazın"),
  password: z.string().min(6, "Şifrə çox qısadır"),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Şifrələr eyni deyil",
  path: ["confirmPassword"],
});

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registerSchema)
  });

  const onSubmit = (data) => {
    console.log("Qeydiyyat məlumatları:", data);
    // SAXTA QEYDİYYAT PROSESİ:
    // Normalda burada API-ya sorğu gedir. Biz hələlik simulyasiya edirik:
    localStorage.setItem('token', 'fake-bilet-123'); // Bilet verildi!
    alert("Qeydiyyat uğurlu! İndi içəri daxil olursunuz...");
    navigate('/dashboard'); // Avtomatik Dashboard-a uçduq
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Bilet Al (Qeydiyyat)</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register('username')} placeholder="İstifadəçi adı" /><br/>
        {errors.username && <span style={{color:'red'}}>{errors.username.message}</span>}<br/>

        <input {...register('email')} placeholder="Email" /><br/>
        {errors.email && <span style={{color:'red'}}>{errors.email.message}</span>}<br/>

        <input {...register('password')} type="password" placeholder="Şifrə" /><br/>
        {errors.password && <span style={{color:'red'}}>{errors.password.message}</span>}<br/>

        <input {...register('confirmPassword')} type="password" placeholder="Şifrə təkrarı" /><br/>
        {errors.confirmPassword && <span style={{color:'red'}}>{errors.confirmPassword.message}</span>}<br/>

        <button type="submit">Qeydiyyatı Tamamla</button>
      </form>
    </div>
  );
};

export default RegisterPage;