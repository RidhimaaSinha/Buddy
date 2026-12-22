'use server';

import bcrypt from 'bcryptjs';
import { connectDB } from './mongodb';
import { UserModel } from '@/models/User';
import {AuthError} from 'next-auth';
import { signIn } from 'next-auth/react';

export async function login(_error: string, formData: FormData) {
    try {
        // Use the signIn function from next-auth to authenticate the user with credentials
        await signIn('credentials', {
            email: String(formData.get('email')).trim().toLowerCase(),
            password: String(formData.get('password')),
            redirect: false, // Prevent automatic redirection after login
        });
    } 
    catch (error) {
        if (error instanceof AuthError) {
            return 'Invalid credentials';
        } else {
            throw new Error('An error occurred during login');
        }
    }
    return '';
}


export async function signup(_error: string, formData: FormData) {
    const email = String(formData.get('email')).trim().toLowerCase();
    const password = String(formData.get('password'));
    if (!email.includes('@') || password.length < 8) {
    return 'Enter valid email or password (min 8 characters)';
  }

  await connectDB();
  if (await UserModel.exists({ email })) {
    return 'User already exists';
  }

  await UserModel.create({
    email,
    passwordHash: await bcrypt.hash(password, 10),
  });
  return login('', formData); // Automatically log in the user after signup
}