"use client";

import { getFirestore, doc, setDoc } from "firebase/firestore";
import { updateProfile, type User } from "firebase/auth";
import { initializeFirebase } from "@/firebase";

const { firestore } = initializeFirebase();

export async function createUserDocument(user: User, name: string) {
    if (!user) return;

    await updateProfile(user, {
        displayName: name,
    });

    const userRef = doc(firestore, `users/${user.uid}`);
    const userData = {
        id: user.uid,
        userName: name,
        email: user.email,
        isAdmin: false,
        isTeacher: false,
    };

    return await setDoc(userRef, userData);
}

export async function createAdminUserDocument(user: User, name: string) {
    if (!user) return;

    await updateProfile(user, {
        displayName: name,
    });

    const userRef = doc(firestore, `users/${user.uid}`);
    const adminRoleRef = doc(firestore, `roles_admin/${user.uid}`);
    
    const userData = {
        id: user.uid,
        userName: name,
        email: user.email,
        isAdmin: true,
        isTeacher: false,
    };

    await setDoc(userRef, userData);
    await setDoc(adminRoleRef, { admin: true });
}
