// hooks/useAuth.js
import { useState, useEffect } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function useAuth() {
  const [loading, setLoading] = useState(true);
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      try {
        const token = await AsyncStorage.getItem("access_token");
        console.log("TOKEN:", token);
        setIsSignedIn(!!token);
      } catch (err) {
        console.error("Auth check failed:", err);
        setIsSignedIn(false);
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, []);

  return { isSignedIn, loading }; 
}
