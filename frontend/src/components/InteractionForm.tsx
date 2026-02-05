import { useState } from "react";
import type { Interaction } from "../types/interactionType";



interface InteractionFormProps {
    onSaved: ()=> void;
}
export default function InteractionForm({ onSaved }: InteractionFormProps ) {

    const [name, setName] = useState("");
    const [lastInteractionAt, setLastInteractionAt] = useState("");
    const [summary, setSummary] = useState("");
    const [notes, setNotes] = useState("");
    const [followUpDays, setFollowUpDays] = useState<number | "N/A">(7);
    const [followedUp, setFollowedUp] = useState(false);

    function calculateFollowUp(lastInteractionAt: string, days: number | "N/A"): string{
        if (days === "N/A") return "N/A";
        const date = new Date(lastInteractionAt);
        date.setDate(date.getDate() + days);
        return date.toISOString();
    }


    
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const newInteraction: Omit<Interaction, "id"> = {
            name, 
            lastInteractionAt,
            followUpAt: calculateFollowUp(lastInteractionAt, followUpDays),
            notes,
            summary,
            followedUp
         };
        console.log(JSON.stringify(newInteraction));
        const response = await fetch("http://localhost:3000/interactions", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newInteraction)
        });

        const data = await response.json();
        onSaved();
        console.log('Saved interaction:', data);
    };
    
    
    return(
        <>
            <form onSubmit={handleSubmit}>
                <div className="interactive-form">
                    <h2>Conversation Logger</h2>
                    <div className="interactive-form-field">
                        <label>Name</label>
                        <input required
                            type="text"
                            value={name}
                            onChange={(e)=>{setName(e.target.value)}}
                        />
                    </div>
                    
                    <div className="interactive-form-field">
                        <label>Last Interaction</label>
                        <input required
                            type="date"
                            value={lastInteractionAt}
                            onChange={(e)=>{setLastInteractionAt(e.target.value)}}
                        />
                    </div>

                    <div className="interactive-form-field">
                        <label>Follow Up Timeline</label>
                        <select 
                            value={followUpDays}
                            onChange={(e)=>{
                                const val = e.target.value;
                                setFollowUpDays(val === "N/A" ? "N/A" : Number(e.target.value))
                            }}
                        > 
                            <option value="N/A">N/A</option>

                            {[1, 2, 3, 7, 14, 30].map((days)=> (
                                <option key={days} value={days}>
                                    {days} {days === 1 ? "day": "days"}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="interactive-form-field">
                        <label>Summary</label>
                        <input 
                            type="text"
                            name="notes"
                            value={summary}
                            onChange={(e)=> {setSummary(e.target.value)}}
                        />
                    </div>
                    
                    <div className="interactive-form-field">
                        <label>Notes</label>
                        <input 
                            type="text"
                            name="notes"
                            value={notes}
                            onChange={(e)=> {setNotes(e.target.value)}}
                        />
                    </div>

                    <div className="interactive-form-field">
                        <label>Followed Up?</label>
                        <input 
                            type="checkbox"
                            name="notes"
                            checked={followedUp}
                            onChange={(e)=> {setFollowedUp(e.target.checked)}}
                        />
                    </div>

                    <div className="interactive-form-button">
                        <button type="submit">Submit</button>
                    </div>
                </div>
            </form>
        </>
    )
}