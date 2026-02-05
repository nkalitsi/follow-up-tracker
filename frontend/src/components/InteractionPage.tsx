import { useEffect, useState } from "react";
import InteractionForm from "./InteractionForm";
import InteractionList from "./InteractionList";
import type { Interaction } from "../types/interactionType";

export default function InteractionPage() {


    const [interactions, setInteractions]= useState<Interaction[]>([]);

    const loadInteractions = async () => {
        const response = await fetch("http://localhost:3000/interactions", {
            method: 'GET'
         }
        );
        const data = await response.json();
        setInteractions(data);
    };

    useEffect(()=>{
        loadInteractions();
    }, []);

    return(
        <>
            <div className="d-flex vh-100">
                <div className="p-3 flex-shrink-0">
                    <InteractionForm onSaved={loadInteractions}/>
                </div>
                <div className="min-height-0 flex-1">
                    <InteractionList interactions={interactions}/>
                </div>
            </div>
        </>
    )
}