const express = require('express');
const { saveInteraction, getInteractions } = require('../services/interactionService');
const router = express.Router();

router.get("/", async (req, res)=>{
    try{
        const list = await getInteractions();
        // console.log("List in get /interactions:", list);
        res.status(201).json(list);
        // console.log("Success in GET /interactions", list);

    } catch(err) {
        console.log("Error in GET /interactions:", err);
    }
});

router.post("/", async (req, res)=>{
    try {
        const interaction = req.body;

        const saved = await saveInteraction(interaction);
        console.log("Success in POST /interactions:", saved);

        res.status(201).json(saved);
    } catch(err){
        console.log("Error in POST /interactions:", err);
        res.status(500).json({error: "Failed to save interaction"})
    }
});
module.exports = router;