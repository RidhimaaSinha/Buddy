import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { connectDB } from './mongodb';
import { UserModel } from '@/models/User';

// used to handle authentication for the app/api/chat/auth/[...nextauth]/route.ts by 
// exporting the handlers, auth, signIn, and signOut functions

export const { handlers, auth, signIn, signOut } = NextAuth({
    secret: process.env.AUTH_SECRET,
    // Configure one or more authentication providers
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      // authorize function to validate user credentials against the database
      async authorize({ email, password }) {
        await connectDB();
        const user = await UserModel.findOne({ email: String(email).trim().toLowerCase() });
        console.log('user:', !!user);
        if (!user) return null;
        // compare the provided password with the hashed password stored in the database
        const ok = await bcrypt.compare(String(password), user.passwordHash);
        console.log('password match?', ok);
        // if the credentials are valid, return the user object with id and email, 
        // otherwise return null
        return ok ? { id: user.id, email: user.email } : null;
      },
    }),
  ], 

  // secret used to encrypt the session and JWT tokens
  callbacks: {
    // customize the session object to include the user id from the token
    session({ session, token }) {
      session.user.id = token.sub!;
      return session;
    },
  },
});