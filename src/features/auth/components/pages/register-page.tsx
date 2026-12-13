import AuthImagePanel from "../authImage-panel";
import RegisterForm from "../register-form";

function RegisterPage() {
  return (
    <main className="auth-page">
      <section className="auth-form-panel">
        <RegisterForm />
      </section>

      <AuthImagePanel
        src="/auth-visual.png"
        alt="Cirvo illustration and customer testimonial"
      />
    </main>
  );
}

export default RegisterPage;
