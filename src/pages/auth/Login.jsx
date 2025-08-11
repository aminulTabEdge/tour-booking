import img from "../../assets/images/img.jpg";
import LoginForm from "../../components/modules/auth/LoginForm";

const Login = () => {
  return (
    <section className="flex flex-col min-h-screen items-center justify-center">
      <div className="grid grid-cols-2 bg-slate-800 shadow-2xl ">
        {/* Lift side banner */}
        <img className="w-[500px] h-[600px] object-cover " src={img} alt="" />
        {/* Right side form */}
        <div>
          <LoginForm />
        </div>
      </div>
    </section>
  );
};

export default Login;
