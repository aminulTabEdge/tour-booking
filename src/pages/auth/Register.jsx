import img from "../../assets/images/img.jpg";
import LoginForm from "../../components/modules/auth/LoginForm";
import RegisterForm from "../../components/modules/auth/RegisterForm";

const Register = () => {
  return (
    <section className="flex flex-col min-h-screen items-center justify-center">
      <div className="grid lg:grid-cols-2 lg:bg-slate-800 lg:shadow-2xl ">
        {/* Lift side banner */}
        <div>
          <RegisterForm />
        </div>
        {/* Right side form */}
        <img
          className="w-[500px] h-[600px] object-cover hidden lg:block"
          src={img}
          alt=""
        />
      </div>
    </section>
  );
};

export default Register;
