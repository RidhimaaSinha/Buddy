'use server';
import {AuthError} from 'next-auth';
import bcrypt from 'bcryptjs';
import { connectDB } from './mongodb';
import { UserModel } from '@/models/User';
//import { signIn } from 'next-auth/react';
import {signIn, signOut} from './auth'
import { redirect } from 'next/navigation';
import {refresh} from 'next/cache';
import {auth} from './auth';
import { ChatModel } from '@/models/Chat';

export async function login(_error: string, formData: FormData) {
  try {
    await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo: '/',
    });
  } catch (error) {
    if (error instanceof AuthError) return 'Invalid credentials';
    throw error; // original error wapas throw karo, isi mein redirect hota hai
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

export async function logout() {
    await signOut({ redirectTo: '/login' }); // Prevent automatic redirection after logout
}

export async function newChat() {
  redirect(`/chat/${crypto.randomUUID()}`);
}

export async function renameChat(id:string, title: string) {
  const session = await auth();
  if(!session?.user?.id || !title.trim()) return;

  await connectDB();
  await ChatModel.updateOne(
    { _id: id, userId: session.user.id },
    { title: title.trim().slice(0, 50) },
    { timestamps: false }
  );
  refresh(); // Refresh to reflect the updated chat title in sidebar
}

export async function deleteChat(id: string, isActive: boolean) {
  const session = await auth();
  if (!session?.user?.id) return;

  await connectDB();
  await ChatModel.deleteOne({ _id: id, userId: session.user.id });
  if (isActive) redirect('/');
  refresh();
}