import { redirect } from "react-router";

// Login.jsx (bottom)
const dummyData = {
  email: "abc@gmail.com",
  password: "abc123",
};

export async function handleLogin({ request }) {
  const formData = await request.formData();
  const { email, password, rememberMe } = Object.fromEntries(formData);

  if (email === dummyData.email && password === dummyData.password) {
    // handle remember me
    if (rememberMe) {
      localStorage.setItem("credentials", JSON.stringify({ email, password }));
    } else {
      localStorage.removeItem("credentials");
    }
    // return redirect("/dashboard");
    return {
      success: true,
      message: "Login successful!",
      user: { email },
    };
  }

  return {
    success: false,
    message: "Invalid email or password.",
  };
}
export async function handleSignUp({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  return {
    message: "Signed up successfully",
  };
}
