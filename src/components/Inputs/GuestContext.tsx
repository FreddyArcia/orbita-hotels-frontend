import { createContext, useState, FC, ReactNode } from 'react';
// import GuestForm from './GuestForm';

type Guest = {
    id: number;
    name: string;
    age: string;
};

type GuestContextType = {
    guests: Guest[];
    addGuest: (guest: Guest) => void;
    updateGuest: (id: number, updatedGuest: Guest) => void;
};

export const GuestContext = createContext<GuestContextType | null>(null);

type GuestProviderProps = {
    children: ReactNode;
};

export const GuestProvider: FC<GuestProviderProps> = ({ children }) => {
    const [guests, setGuests] = useState<Guest[]>([]);

    const addGuest = (newGuest: Guest) => {
        setGuests([...guests, newGuest]);
    };

    const updateGuest = (id: number, updatedGuest: Guest) => {
        console.log("ID:", id)
        setGuests(guests.map(guest => guest.id === id ? updatedGuest : guest));
    };

    return (
        <GuestContext.Provider value={{ guests, addGuest, updateGuest }}>
            {children}
        </GuestContext.Provider>
    );
};