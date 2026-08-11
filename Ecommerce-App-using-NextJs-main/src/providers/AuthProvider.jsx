"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";

import { getMe } from "@/services/authApi";
import { setUser, clearUser, setLoading } from "@/redux/slices/authSlice";

export default function AuthProvider({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const loadUser = async () => {
      dispatch(setLoading(true));

      try {
        const data = await getMe();

        dispatch(setUser(data.user));
      } catch (error) {
        dispatch(clearUser());
      }
    };

    loadUser();
  }, [dispatch]);

  return <>{children}</>;
}
