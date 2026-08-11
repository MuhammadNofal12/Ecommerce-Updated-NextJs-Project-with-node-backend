import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../models/user.js";

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL:
          process.env.GOOGLE_CALLBACK_URL ||
          "http://localhost:4000/api/v1/auth/google/callback",
      },
      async (_accessToken, _refreshToken, profile, done) => {
        try {
          const email = profile.emails?.[0]?.value?.toLowerCase();
          if (!email) return done(new Error("Google account has no email"));

          let user = await User.findOne({ email });

          if (!user) {
            user = await User.create({
              name: profile.displayName || "Google User",
              email,
              password: undefined,
              authProvider: "google",
              googleId: profile.id,
              avatar: profile.photos?.[0]?.value || "",
              role: "user",
            });
          } else if (!user.googleId) {
            user.googleId = profile.id;
            user.authProvider = "google";
            if (!user.avatar && profile.photos?.[0]?.value) {
              user.avatar = profile.photos[0].value;
            }
            await user.save();
          }

          done(null, user);
        } catch (error) {
          done(error);
        }
      },
    ),
  );
}

export default passport;
