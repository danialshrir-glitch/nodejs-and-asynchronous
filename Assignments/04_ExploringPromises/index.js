const PromiseStatuses = Object.freeze({
    Pending: "pending",
    Fulfilled: "fulfilled",
    Rejected: "rejected",
});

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
    const promise1 = delayedResolution(ms1);
    const promise2 = delayedRejection(ms2);

    const promises = [promise1, promise2];

    Promise.race(promises)
        .then((faster) => {
            console.log(faster);
        })
        .catch((err) => {
            console.log(err);
        });
};

const handleMultiplePromises = async (promisesArr) => {
    const allResolvedRejected = {
        resolved: 0,
        rejected: 0,
    };

    try {
        const afterSettling = await Promise.allSettled(promisesArr);

        afterSettling.forEach((result) => {
            if (result.status === PromiseStatuses.Fulfilled) {
                allResolvedRejected.resolved++;
            }
        });

        allResolvedRejected.rejected = afterSettling.length - allResolvedRejected.resolved;

        return allResolvedRejected;
    } catch (err) {
        return allResolvedRejected;
    }
};

const handleMultipleResolutions = async (promisesArr) => {
    try {
        await Promise.all(promisesArr);

        return "All promises resolved";
    } catch (err) {
        return "ERROR: At least one promise rejected";
    }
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
