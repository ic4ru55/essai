import React, { useState } from "react";
import { FaUserAlt, FaLock } from "react-icons/fa";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import "./loginForm.css";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Vérifie si l'email est valide
  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setEmail(value);
    if (!emailRegex.test(value)) {
      setEmailError("Email invalide ❌");
    } else {
      setEmailError("");
    }
  };

  // Vérifie la force du mot de passe
  const validatePassword = (value) => {
    setPassword(value);
    if (value.length < 6) {
      setPasswordError("Mot de passe trop court (6 caractères min) ❌");
    } else {
      setPasswordError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!emailError && !passwordError && email && password) {
      setMessage(`✅ Bienvenue, ${email} !`);
    } else {
      setMessage("Veuillez corriger les erreurs ❌");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Connexion</h2>

        {/* Champ Email */}
        <div className="form-group">
          <FaUserAlt className="icon" />
          <input
            type="email"
            placeholder="Adresse Email"
            value={email}
            onChange={(e) => validateEmail(e.target.value)}
            required
          />
        </div>
        {emailError && <p className="error">{emailError}</p>}

        {/* Champ Mot de passe */}
        <div className="form-group">
          <FaLock className="icon" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => validatePassword(e.target.value)}
            required
          />
          <span
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
          </span>
        </div>
        {passwordError && <p className="error">{passwordError}</p>}

        {/* Bouton */}
        <button type="submit" className="login-button">Se connecter</button>

        {/* Message */}
        {message && <p className="message">{message}</p>}
      </form>
    </div>
  );
};

export default LoginForm;
