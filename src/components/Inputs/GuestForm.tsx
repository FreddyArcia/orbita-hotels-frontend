// GuestForm.tsx
import { useContext, useState, FC } from 'react';
import { GuestContext } from './GuestContext';

type GuestFormProps = {
    guestId?: number;
};

const GuestForm: FC<GuestFormProps> = ({ guestId }) => {
    const guestContext = useContext(GuestContext);

    if (!guestContext) {
        throw new Error("GuestForm must be used within a GuestProvider");
    }

    const { guests, addGuest, updateGuest } = guestContext;
    const existingGuest = guests.find(guest => guest.id === guestId);
    const [name, setName] = useState(existingGuest?.name || '');
    const [age, setAge] = useState(existingGuest?.age || '');

    const handleSubmit = () => {
        const guestData = { id: guestId || Date.now(), name, age };
        if (guestId) {
            updateGuest(guestId, guestData);
            console.log("update", guestData);
            console.log("The ID:", guestId);
        } else {
            addGuest(guestData);
            console.log("add", guestData);
            console.log("The ID:", guestId);

        }
    };

    return (
        <div className="inputStyle">
            <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Guest Name"
            />
            <input
                type="number"
                value={age}
                onChange={e => setAge(e.target.value)}
                placeholder="Guest Age"
            />
            <button onClick={handleSubmit}>
                {guestId ? 'Update Guest' : 'Add Guest'}
            </button>
        </div>
    );
};

export default GuestForm;