// ml/dataprocessing.js

export const preprocessInput = (data) => {
    // Example fields: goals, assists, passes, shots
    // Convert input to numeric tensor-ready array

    return [
        Number(data.goals || 0),
        Number(data.assists || 0),
        Number(data.passes || 0),
        Number(data.shots || 0),
    ];
};

export const preprocessTrainingData = (dataset) => {
    const inputs = [];
    const labels = [];

    dataset.forEach((player) => {
        inputs.push([
            Number(player.goals || 0),
            Number(player.assists || 0),
            Number(player.passes || 0),
            Number(player.shots || 0),
        ]);
        labels.push([Number(player.rating || 0)]); // label
    });

    return { inputs, labels };
};
