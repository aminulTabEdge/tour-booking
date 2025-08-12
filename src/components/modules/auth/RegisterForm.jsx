import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import useAxios from "../../../hooks/useAxios";

const RegisterForm = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    console.log(data);
    const res = await useAxios.post("/user/register", data);
    console.log(res);
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="px-14 flex flex-col justify-center min-h-[600px] gap-8"
    >
      <h2 className="text-center text-3xl mt-4 font-bold">Register</h2>
      {/* Email */}
      <div className="flex flex-col gap-2">
        <label className="label">Name</label>
        <input
          {...register("name")}
          type="text"
          className="input w-full"
          placeholder="John Doe"
        />
      </div>
      {/* Email */}
      <div className="flex flex-col gap-2">
        <label className="label">Email</label>
        <input
          {...register("email")}
          type="email"
          className="input w-full"
          placeholder="john@company.com"
        />
      </div>
      {/* Password */}
      <div className="flex flex-col gap-2">
        <label className="label">Password</label>
        <input
          {...register("password")}
          type="password"
          className="input w-full"
          placeholder="*********"
        />
      </div>
      <button type="submit" className="btn btn-warning">
        Register
      </button>
      <p className="text-center">
        You have an account? Please{" "}
        <Link className="text-blue-500 underline" to="/login">
          Login
        </Link>
      </p>
    </form>
  );
};

export default RegisterForm;
