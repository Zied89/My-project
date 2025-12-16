// src/components/Formulaire/Login.jsx
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// Fonction pour simuler Firebase Auth
const mockAuth = {
  signInWithEmailAndPassword: (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulation de validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email)) {
          reject({ code: "auth/invalid-email", message: "Email invalide" });
          return;
        }
        
        if (password.length < 6) {
          reject({ code: "auth/wrong-password", message: "Mot de passe incorrect" });
          return;
        }
        
        // Simulation d'utilisateur
        resolve({
          user: {
            uid: "mock-user-" + Date.now(),
            email: email,
            displayName: email.split('@')[0],
            emailVerified: true
          }
        });
      }, 1000);
    });
  },
  
  sendPasswordResetEmail: (email) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email)) {
          reject({ code: "auth/invalid-email", message: "Email invalide" });
          return;
        }
        
        console.log(`Email de réinitialisation envoyé à: ${email}`);
        resolve();
      }, 1000);
    });
  }
};

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetLoading, setResetLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  // Vérifier si un message a été passé depuis Signup
  useEffect(() => {
    if (location.state?.message) {
      // Afficher un message temporaire de succès
      const successMsg = document.createElement("div");
      successMsg.className = "fixed top-4 right-4 p-4 bg-green-900/90 border border-green-700 rounded-lg text-green-300 z-50";
      successMsg.innerHTML = `
        <div class="flex items-center">
          <i class="fas fa-check-circle mr-2"></i>
          <span>${location.state.message}</span>
        </div>
      `;
      document.body.appendChild(successMsg);
      
      // Pré-remplir l'email si disponible
      if (location.state?.email) {
        setEmail(location.state.email);
      }
      
      setTimeout(() => {
        successMsg.remove();
      }, 5000);
    }
    
    // Vérifier s'il y a un utilisateur mémorisé
    const savedEmail = localStorage.getItem("rememberedEmail");
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
    
    // Vérifier si l'utilisateur est déjà connecté
    const userSession = localStorage.getItem("userSession");
    if (userSession) {
      // Optionnel: rediriger automatiquement si déjà connecté
      // navigate("/Hero");
    }
  }, [location, navigate]);

  const validateForm = () => {
    if (!email.trim()) {
      setError("Veuillez saisir votre email.");
      return false;
    }
    
    if (!password) {
      setError("Veuillez saisir votre mot de passe.");
      return false;
    }
    
    // Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError("Format d'email invalide.");
      return false;
    }
    
    // Validation mot de passe (min 6 caractères)
    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      return false;
    }
    
    return true;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setError("");
    setLoading(true);

    try {
      // Utiliser la fonction mock au lieu de Firebase
      const userCredential = await mockAuth.signInWithEmailAndPassword(email.trim(), password);
      const user = userCredential.user;
      
      console.log("Connexion simulée réussie !", user);
      
      // Mémoriser l'email si "Se souvenir de moi" est coché
      if (rememberMe) {
        localStorage.setItem("rememberedEmail", email.trim());
      } else {
        localStorage.removeItem("rememberedEmail");
      }
      
      // Stocker les informations utilisateur
      localStorage.setItem("userSession", JSON.stringify({
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        isAuthenticated: true,
        timestamp: new Date().getTime()
      }));
      
      // Stocker aussi pour d'autres composants
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("currentUser", JSON.stringify({
        email: user.email,
        name: user.displayName
      }));
      
      // Redirection vers la page d'accueil
      setTimeout(() => {
        navigate("/Hero", { replace: true });
      }, 500);
      
    } catch (err) {
      console.error("Erreur de connexion:", err);
      
      // Messages d'erreur personnalisés
      switch (err.code) {
        case "auth/invalid-email":
          setError("Format d'email invalide.");
          break;
        case "auth/user-not-found":
          setError("Aucun compte trouvé avec cet email.");
          break;
        case "auth/wrong-password":
          setError("Mot de passe incorrect.");
          break;
        default:
          setError(err.message || "Email ou mot de passe incorrect.");
          break;
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    
    if (!resetEmail.trim()) {
      alert("Veuillez saisir votre email.");
      return;
    }
    
    // Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(resetEmail.trim())) {
      alert("Format d'email invalide.");
      return;
    }
    
    setResetLoading(true);
    setResetSuccess(false);
    
    try {
      await mockAuth.sendPasswordResetEmail(resetEmail.trim());
      setResetSuccess(true);
      setTimeout(() => {
        setShowResetModal(false);
        setResetSuccess(false);
        setResetEmail("");
      }, 3000);
    } catch (err) {
      console.error("Erreur réinitialisation:", err);
      alert(err.message || "Erreur lors de l'envoi. Réessayez.");
    } finally {
      setResetLoading(false);
    }
  };

  // Fonction pour créer un compte test rapide
  const handleQuickTest = () => {
    setEmail("test@example.com");
    setPassword("123456");
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-4">
        <div
          className="w-full max-w-md bg-gray-900/80 shadow-2xl rounded-2xl p-8 
          border border-gray-700 relative overflow-hidden backdrop-blur-sm animate-fadeIn"
        >
          {/* Effets visuels */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5"></div>
          
          {/* Points lumineux */}
          <div className="absolute top-0 left-1/4 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"></div>
          
          {/* Bannière de démo */}
          <div className="absolute top-4 right-4 bg-yellow-500/20 text-yellow-300 text-xs px-3 py-1 rounded-full border border-yellow-500/30">
            <i className="fas fa-flask mr-1"></i> Mode Démo
          </div>
          
          <div className="relative z-10">
            {/* En-tête */}
            <div className="text-center mb-10">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center animate-pulse-slow">
                <i className="fas fa-lock text-white text-2xl"></i>
              </div>
              <h2 className="text-4xl font-bold text-white mb-2">
                Connexion
              </h2>
              <p className="text-gray-400">Mode démonstration (sans Firebase)</p>
            </div>

            {/* Bouton test rapide */}
            <div className="mb-6">
              <button
                onClick={handleQuickTest}
                className="w-full py-2 bg-gradient-to-r from-green-600 to-emerald-600 
                text-white text-sm rounded-lg hover:opacity-90 transition-opacity mb-2"
              >
                <i className="fas fa-bolt mr-2"></i>
                Remplir avec un compte test
              </button>
              <p className="text-gray-500 text-xs text-center">
                Email: test@example.com | Mot de passe: 123456
              </p>
            </div>

            {/* Message d'erreur */}
            {error && (
              <div className="mb-6 p-4 bg-red-900/40 border border-red-700/50 rounded-xl animate-shake backdrop-blur-sm">
                <div className="flex items-start">
                  <i className="fas fa-exclamation-triangle text-red-400 text-lg mr-3 mt-0.5"></i>
                  <div>
                    <p className="text-red-300 font-medium">Échec de connexion</p>
                    <p className="text-red-400/90 text-sm mt-1">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Formulaire */}
            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email */}
              <div className="space-y-2">
                <label className="text-gray-300 text-sm font-medium flex items-center">
                  <i className="fas fa-envelope mr-2 text-blue-400"></i>
                  Adresse Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="votre@email.com"
                    className="w-full px-4 pl-10 py-3.5 bg-gray-800/40 text-white rounded-xl 
                    border border-gray-700 focus:border-blue-500 focus:ring-3 
                    focus:ring-blue-500/20 transition-all duration-200 backdrop-blur-sm
                    disabled:opacity-50"
                    disabled={loading}
                  />
                  <i className="fas fa-at absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"></i>
                </div>
              </div>

              {/* Mot de passe */}
              <div className="space-y-2">
                <label className="text-gray-300 text-sm font-medium flex items-center">
                  <i className="fas fa-key mr-2 text-purple-400"></i>
                  Mot de passe
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full px-4 pl-10 py-3.5 bg-gray-800/40 text-white rounded-xl 
                    border border-gray-700 focus:border-purple-500 focus:ring-3 
                    focus:ring-purple-500/20 transition-all duration-200 backdrop-blur-sm
                    disabled:opacity-50"
                    disabled={loading}
                  />
                  <i className="fas fa-lock absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"></i>
                </div>
              </div>

              {/* Options */}
              <div className="flex items-center justify-between">
                <label className="flex items-center cursor-pointer">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="sr-only"
                      disabled={loading}
                    />
                    <div className={`w-5 h-5 rounded border ${rememberMe ? 'bg-blue-500 border-blue-500' : 'bg-gray-800 border-gray-600'} transition-all`}>
                      {rememberMe && (
                        <i className="fas fa-check text-white text-xs absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></i>
                      )}
                    </div>
                  </div>
                  <span className="ml-2 text-gray-400 text-sm">Se souvenir de moi</span>
                </label>
                
                <button
                  type="button"
                  onClick={() => setShowResetModal(true)}
                  className="text-sm text-blue-400 hover:text-blue-300 transition hover:underline"
                  disabled={loading}
                >
                  Mot de passe oublié ?
                </button>
              </div>

              {/* Bouton de connexion */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600
                text-white font-semibold text-lg shadow-lg transition-all duration-300
                flex items-center justify-center group relative overflow-hidden
                ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]'}`}
              >
                {/* Effet de survol */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-3"></i>
                    Connexion en cours...
                  </>
                ) : (
                  <>
                    <i className="fas fa-sign-in-alt mr-3"></i>
                    Se connecter (Mode Démo)
                  </>
                )}
              </button>
            </form>

            {/* Séparateur */}
            <div className="my-8 flex items-center">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>
              <span className="px-4 text-gray-500 text-sm">Nouveau ici ?</span>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>
            </div>

            {/* Bouton d'inscription */}
            <div className="text-center">
              <a
                href="/signup"
                className="inline-flex items-center justify-center w-full py-3 px-6 border-2 border-gray-700 
                text-gray-300 rounded-xl hover:border-blue-500 hover:text-blue-400 
                transition-all duration-200 hover:bg-blue-500/10 group"
              >
                <i className="fas fa-user-plus mr-2 group-hover:rotate-12 transition-transform"></i>
                Créer un nouveau compte
              </a>
            </div>

            {/* Information mode démo */}
            <div className="mt-8 p-4 bg-gray-800/40 rounded-xl border border-gray-700">
              <div className="flex items-start">
                <i className="fas fa-info-circle text-blue-400 text-lg mr-3 mt-0.5"></i>
                <div>
                  <p className="text-gray-300 font-medium text-sm">Mode Démonstration</p>
                  <p className="text-gray-400 text-xs mt-1">
                    Ce système utilise une authentification simulée. Aucune donnée n'est envoyée à un serveur.
                    Pour une version réelle, connectez Firebase dans <code className="bg-gray-900 px-1 rounded">firebaseConfig.js</code>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de réinitialisation */}
      {showResetModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-gray-900/90 backdrop-blur-md border border-gray-700 rounded-2xl p-8 max-w-md w-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">
                <i className="fas fa-key mr-2 text-blue-400"></i>
                Réinitialiser le mot de passe
              </h3>
              <button
                onClick={() => setShowResetModal(false)}
                className="text-gray-400 hover:text-white text-lg"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            {resetSuccess ? (
              <div className="p-4 bg-green-900/30 border border-green-700 rounded-xl">
                <div className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 text-xl mr-3"></i>
                  <div>
                    <p className="text-green-300 font-medium">Email simulé envoyé !</p>
                    <p className="text-green-400 text-sm mt-1">
                      En mode réel, un email serait envoyé à {resetEmail}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <p className="text-gray-400 mb-6">
                  Entrez votre email pour simuler l'envoi d'un lien de réinitialisation.
                </p>
                
                <form onSubmit={handleResetPassword}>
                  <div className="space-y-4">
                    <input
                      type="email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      placeholder="votre@email.com"
                      className="w-full px-4 py-3 bg-gray-800/40 text-white rounded-xl 
                      border border-gray-700 focus:border-blue-500 focus:ring-2 
                      focus:ring-blue-500/20 transition-all"
                      required
                    />
                    
                    <button
                      type="submit"
                      disabled={resetLoading}
                      className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 
                      text-white rounded-xl font-medium hover:opacity-90 transition-opacity
                      disabled:opacity-50"
                    >
                      {resetLoading ? (
                        <>
                          <i className="fas fa-spinner fa-spin mr-2"></i>
                          Simulation d'envoi...
                        </>
                      ) : (
                        "Simuler l'envoi d'email"
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Styles CSS */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
        
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
        
        code {
          font-family: 'Courier New', monospace;
          font-size: 0.9em;
        }
      `}</style>
    </>
  );
}

export default Login;