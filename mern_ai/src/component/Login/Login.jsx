import { useContext, useState } from 'react';
import styles from './Login.module.css';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import GoogleIcon from '@mui/icons-material/Google';

import { auth, provider } from '../../utils/firebase';
import { signInWithPopup } from 'firebase/auth';
import { AuthContext } from '../../utils/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from '../../utils/axios';

const Login = () => {
  const { setLogin, setUserInfo } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (loading) return;

    setLoading(true);

    try {
      // 🔐 Google Sign-In
      const result = await signInWithPopup(auth, provider);
      const firebaseUser = result?.user;

      if (!firebaseUser) {
        alert("Google login failed");
        return;
      }

      // 📦 Prepare user data
      const userData = {
        name: firebaseUser.displayName,
        email: firebaseUser.email,
        photoUrl: firebaseUser.photoURL
      };

      // 📡 Send to backend
      const res = await axios.post('/api/user', userData);
      const backendUser = res?.data?.user;

      if (!backendUser?._id) {
        alert("Login error: User ID missing");
        return;
      }

      // 💾 Save user
      setUserInfo(backendUser);
      localStorage.setItem("userInfo", JSON.stringify(backendUser));
      localStorage.setItem("isLogin", "true");

      // 🔁 Redirect
      setLogin(true);
      navigate('/dashboard');

    } catch (err) {
      console.log("LOGIN ERROR:", err);

      // ❌ Ignore popup close
      if (err.code === "auth/popup-closed-by-user") return;

      alert(err?.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.Login}>
      <div className={styles.loginCard}>

        <div className={styles.loginCardTitle}>
          <h1>Login</h1>
          <VpnKeyIcon />
        </div>

        <button
          className={styles.googleBtn}
          onClick={handleLogin}
          disabled={loading}
        >
          <GoogleIcon sx={{ fontSize: 20, color: "red" }} />
          {loading ? "Signing in..." : "Sign in with Google"}
        </button>

      </div>
    </div>
  );
};

export default Login;