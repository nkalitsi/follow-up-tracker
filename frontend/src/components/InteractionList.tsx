import { useState, useEffect } from "react";
import type { Interaction } from "../types/interactionType";

  interface Props {
    interactions: Interaction[]
  };


  function TruncatedCell({ text, maxChars = 50 }: { text: string|undefined; maxChars?: number }) {
    const [expanded, setExpanded] = useState(false);
  
    if (!text) return <span>N/A</span>;
  
    if (text.length <= maxChars) return <span>{text}</span>;
  
    return (
      <div>
        <span className="whitespace-pre-wrap">{expanded ? text : text.slice(0, maxChars) + "..."}</span>
        <button
          className="ml-1 text-blue-500 underline text-sm"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Collapse" : "Expand"}
        </button>
      </div>
    );
  }

export default function InteractionList({ interactions }: Props){

   
      
    // const [interactions, setInteractions] = useState<Interaction[]>([]);
    // async function handleClick(){
    //     const response = await fetch("http://localhost:3000/interactions", {
    //         method: 'GET'
    //     });
    //     const data = await response.json();
    //     setInteractions(data);
    //     console.log(data);
    // }
    //     const loadInteractions = async () => {
    //         const res = await fetch("http://localhost:3000/interactions");
    //         const data = await res.json();
    //         setInteractions(data);
    //     };
        
    //     useEffect(() => {
    //         loadInteractions();
    //     }, []);
        
    function handleCheckbox(id: string){}

    function getFollowUpStatus(followUpAt: string): string {
        const today = new Date();
        const followUp = new Date(followUpAt);
      
        // ignore time
        today.setHours(0, 0, 0, 0);
        followUp.setHours(0, 0, 0, 0);
      
        const diff = Math.ceil((followUp.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      
        if (diff < 0) return "Overdue";
        if (diff === 0) return "Today";
        return `${diff} day${diff > 1 ? "s" : ""}`; // X days until follow-up
      }
      
    
    return(
        <>
            {/* <button onClick={handleClick}>Interaction List</button> */}
            {(!interactions || interactions.length === 0) ? (
                <p>No interactions yet</p>
                ) : (
                <div className="table-wrapper">
                    <table>
                        <thead className="sticky-top">
                            <tr>
                                <th className="text-nowrap text-center">Name</th>
                                <th className="text-nowrap text-center">Last Interaction Date</th>
                                <th className="text-nowrap text-center">Follow In</th>
                                <th className="text-nowrap text-center">Conversation Summary</th>
                                <th className="text-nowrap text-center">Notes</th>
                                <th className="text-nowrap text-center">Followed Up?</th>
                            </tr>
                        </thead>
                        <tbody>
                        {interactions.map((interaction) => (
                            <tr key={interaction.id}>
                                <td>{interaction.name}</td>
                                <td>{interaction.lastInteractionAt}</td>
                                <td>
                                    {
                                        interaction.followUpAt ?
                                        getFollowUpStatus(interaction.followUpAt) : "N/A"}
                                </td>
                                <td><TruncatedCell text={interaction.notes} maxChars={50} /></td>
                                <td><TruncatedCell text={interaction.summary} maxChars={50} /></td>
                                <td>
                                    <input
                                        type="checkbox"
                                        checked={interaction.followedUp}
                                        onChange={()=>{ handleCheckbox(interaction.id);}}
                                        />
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </>
    )
}