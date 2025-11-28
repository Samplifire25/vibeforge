import { db } from './firebase';
import { collection, getDocs, addDoc, query, where, orderBy, limit, updateDoc, doc, increment } from 'firebase/firestore';
import { SEEDED_INTERESTS, Interest } from './interests';

// Seed interests on first app launch
export async function seedInterests() {
    try {
        const interestsRef = collection(db, 'interests');
        const snapshot = await getDocs(interestsRef);

        // Only seed if collection is empty
        if (snapshot.empty) {
            console.log('Seeding interests...');
            const batch = SEEDED_INTERESTS.map(interest =>
                addDoc(interestsRef, {
                    ...interest,
                    createdAt: new Date().toISOString(),
                    isApproved: true,
                    isFeatured: false
                })
            );
            await Promise.all(batch);
            console.log('Interests seeded successfully!');
        }
    } catch (error) {
        console.error('Error seeding interests:', error);
    }
}

// Get all interests
export async function getAllInterests(): Promise<Interest[]> {
    try {
        const interestsRef = collection(db, 'interests');
        const q = query(interestsRef, where('isApproved', '==', true));
        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as Interest[];
    } catch (error) {
        console.error('Error getting interests:', error);
        return [];
    }
}

// Get trending interests (top 10 by usesCount in last 7 days)
export async function getTrendingInterests(): Promise<Interest[]> {
    try {
        const interestsRef = collection(db, 'interests');
        const q = query(
            interestsRef,
            where('isApproved', '==', true),
            orderBy('usesCount', 'desc'),
            limit(10)
        );
        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as Interest[];
    } catch (error) {
        console.error('Error getting trending interests:', error);
        return [];
    }
}

// Create custom interest
export async function createCustomInterest(name: string, category: string = 'Other'): Promise<Interest | null> {
    try {
        const interestsRef = collection(db, 'interests');

        // Check if interest already exists
        const q = query(interestsRef, where('name', '==', name));
        const snapshot = await getDocs(q);

        if (!snapshot.empty) {
            return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as Interest;
        }

        // Create new custom interest
        const newInterest = {
            name,
            category,
            isCustom: true,
            usesCount: 1,
            createdAt: new Date().toISOString(),
            isApproved: false, // Requires admin approval
            isFeatured: false
        };

        const docRef = await addDoc(interestsRef, newInterest);
        return { id: docRef.id, ...newInterest };
    } catch (error) {
        console.error('Error creating custom interest:', error);
        return null;
    }
}

// Increment interest usage count
export async function incrementInterestUsage(interestId: string) {
    try {
        const interestRef = doc(db, 'interests', interestId);
        await updateDoc(interestRef, {
            usesCount: increment(1)
        });
    } catch (error) {
        console.error('Error incrementing interest usage:', error);
    }
}

// Get unapproved custom interests (for admin)
export async function getUnapprovedInterests(): Promise<Interest[]> {
    try {
        const interestsRef = collection(db, 'interests');
        const q = query(
            interestsRef,
            where('isCustom', '==', true),
            where('isApproved', '==', false)
        );
        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as Interest[];
    } catch (error) {
        console.error('Error getting unapproved interests:', error);
        return [];
    }
}

// Approve custom interest (admin only)
export async function approveInterest(interestId: string, isFeatured: boolean = false) {
    try {
        const interestRef = doc(db, 'interests', interestId);
        await updateDoc(interestRef, {
            isApproved: true,
            isFeatured
        });
    } catch (error) {
        console.error('Error approving interest:', error);
    }
}
