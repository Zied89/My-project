import React from "react";

const Profile = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">
      <h1 className="text-4xl font-bold text-cyan-400 mb-6">
        👤 Votre Profil
      </h1>

      <div className="bg-gray-800 p-6 rounded-xl shadow-lg max-w-xl">
        <p><strong>Nom :</strong> Zied Ben Moussa</p>
        <p><strong>Email :</strong> ziedbenmoussa800@gmail.com</p>
        <p><strong>Rôle :</strong> Utilisateur</p>
      </div>
    </div>
  );
};

export default Profile;
