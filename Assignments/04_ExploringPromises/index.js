const delayedResolution = (ms) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => resolve(`Resolved after ${ms} milliseconds`), ms);
    });
};

const delayedRejection = (ms) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => reject(`Rejected after ${ms} milliseconds`), ms);
    });
};

const handlePromises1 = (promise1) => {
    promise1
        .then((msg) => {
            console.log(msg);
        })
        .catch((err) => {
            console.error("ERROR:", err);
        });
};

const handlePromises2 = async (promise2) => {
    try {
        const msg = await promise2;
        console.log(msg);
    } catch (err) {
        console.error("ERROR:", err);
    }
};

const racePromises = (ms1, ms2) => {
    // complete this function.
};

const handleMultiplePromises = (promisesArr) => {
    // complete this function.
};

const handleMultipleResolutions = (promisesArr) => {
    // complete this function.
};

export {
    delayedRejection,
    delayedResolution,
    handleMultiplePromises,
    handleMultipleResolutions,
    handlePromises1,
    handlePromises2,
    racePromises,
};
