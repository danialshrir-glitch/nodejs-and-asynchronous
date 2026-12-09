import env from "env-var";
import dotenv from "dotenv";
import oneLinerJoke from "one-liner-joke";
import fs from "fs";

const EnvironmentVariableNames = Object.freeze({
    JOKE_AMOUNT: "JOKE_AMOUNT",
    JOKE_CATEGORIES: "JOKE_CATEGORIES",
});

const getConfig = () => {
    const environmentVariables = dotenv.config();

    return environmentVariables.parsed;
};

const jokeExists = (arr, joke) => {
    return arr.find((curJoke) => curJoke === joke);
};

const getJokes = (amount, categories) => {
    const jokesArr = [];

    while (jokesArr.length < amount) {
        const randCategory = categories[Math.floor(Math.random() * categories.length)].toString();

        let jokeInArr = true;

        do {
            const randJoke = oneLinerJoke.getRandomJokeWithTag(randCategory);

            if (!jokeExists(jokesArr, randJoke)) {
                jokesArr.push(randJoke);
                jokeInArr = false;
            }
        } while (jokeInArr);
    }

    return jokesArr;
};

const writeJokesToFile = (jokes) => {
    // Complete this function
};

const main = async () => {
    const environmentVars = getConfig();

    const amount = env.get(EnvironmentVariableNames.JOKE_AMOUNT).asString();
    const categories = env.get(EnvironmentVariableNames.JOKE_CATEGORIES).asArray();

    const allJokes = getJokes(amount, categories);

    console.log(allJokes);
};

main();

export { getConfig, getJokes, writeJokesToFile };
