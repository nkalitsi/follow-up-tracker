
const fs = require('fs').promises;
const path = require('path');
const {v4: uuidv4} = require('uuid');

const FILE_PATH = path.join(__dirname, '../data.json');

async function saveInteraction(interactionNoID){
    const interaction = {
        ...interactionNoID,
        id: uuidv4()

    }
    const fileData = await fs.readFile(FILE_PATH, 'utf-8');

    const interactions = JSON.parse(fileData);

    interactions.push(interaction);

    await fs.writeFile(FILE_PATH, JSON.stringify(interactions, null, 2));
    console.log("save interaction");

    return interaction;
}

 async function getInteractions() {
    const fileData = await fs.readFile(FILE_PATH, 'utf-8');
    console.log("getInteractions");
    const interactionList = JSON.parse(fileData);
    return interactionList;
};

module.exports = { saveInteraction, getInteractions };


