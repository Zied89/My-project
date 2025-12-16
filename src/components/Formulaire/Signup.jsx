// src/components/Formulaire/Signup.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    username: "",
    firstname: "",
    lastname: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  /* ===== Utils ===== */
  const hashPassword = (pwd) => btoa(pwd); // ⚠️ DEMO ONLY

  const users = JSON.parse(localStorage.getItem("users") || "[]");

  /* ===== Handlers ===== */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const validateForm = () => {
    if (!formData.email || !formData.password || !formData.username) {
      setError("Veuillez remplir tous les champs obligatoires");
      return false;
    }

    if (formData.password.length < 6) {
      setError("Mot de passe minimum 6 caractères");
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return false;
    }

    if (users.some(u => u.email === formData.email)) {
      setError("Email déjà utilisé");
      return false;
    }

    if (users.some(u => u.username === formData.username)) {
      setError("Nom d'utilisateur déjà utilisé");
      return false;
    }

    return true;
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    const newUser = {
      id: Date.now(),
      email: formData.email.trim(),
      username: formData.username.trim(),
      firstname: formData.firstname.trim(),
      lastname: formData.lastname.trim(),
      password: hashPassword(formData.password),
      role: "USER",               // ⭐ IMPORTANT POUR ADMIN
      createdAt: new Date().toISOString(),
      isActive: true
    };

    localStorage.setItem("users", JSON.stringify([...users, newUser]));

    setSuccess(true);

    setTimeout(() => {
      navigate("/login", {
        state: {
          message: "Compte créé avec succès. Connectez-vous.",
          email: newUser.email
        }
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <form
        onSubmit={handleSignup}
        className="bg-gray-900 p-8 rounded-xl w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-cyan-400">
          Créer un compte
        </h2>

        {error && (
          <p className="bg-red-500/20 border border-red-500 text-red-400 p-2 rounded">
            {error}
          </p>
        )}

        <input
          name="username"
          placeholder="Nom d'utilisateur"
          onChange={handleChange}
          className="input"
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          className="input"
        />

        <input
          name="firstname"
          placeholder="Prénom"
          onChange={handleChange}
          className="input"
        />

        <input
          name="lastname"
          placeholder="Nom"
          onChange={handleChange}
          className="input"
        />

        <input
          name="password"
          type="password"
          placeholder="Mot de passe"
          onChange={handleChange}
          className="input"
        />

        <input
          name="confirmPassword"
          type="password"
          placeholder="Confirmer mot de passe"
          onChange={handleChange}
          className="input"
        />

        <button
          disabled={loading}
          className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-2 rounded"
        >
          {loading ? "Création..." : "Créer le compte"}
        </button>

        <p className="text-center text-gray-400">
          Déjà un compte ?{" "}
          <Link to="/login" className="text-cyan-400 hover:underline">
            Se connecter
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
