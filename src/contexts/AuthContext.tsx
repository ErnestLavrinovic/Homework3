import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth, db } from '../services/firebase';
import { doc, onSnapshot } from 'firebase/firestore';

interface AuthContextValue {
    user: User | null;
    isLoading: boolean;
    profile: UserProfile | null;
    profileError: string;
}

interface UserProfile {
    name: string;
    email: string;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [profileError, setProfileError] = useState('');

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, currentUser => {
            setUser(currentUser);
            setIsLoading(false);
        });
        return unsubscribe;
    }, []);
    useEffect(() => {
        setProfile(null);
        setProfileError('');

        if (!user) return;

        return onSnapshot(
            doc(db, 'users', user.uid),
            snapshot => {
                if (snapshot.exists()) {
                    const data = snapshot.data();

                    setProfile({
                        name: data.name,
                        email: data.email,
                    });
                } else {
                    setProfile(null);
                }
            },
            () => {
                setProfile(null);
                setProfileError('Nepavyko nuskaityti profilio.');
            }
        );
    }, [user]);

    return (
        <AuthContext.Provider value={{ user, isLoading, profile, profileError }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (context === undefined) {
        throw new Error('useAuth turi būti naudojamas AuthProvider viduje.');
    }

    return context;
}