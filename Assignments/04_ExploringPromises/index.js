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
    // complete this function.
};

const handlePromises2 = async (promise2) => {
    // complete this function.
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
