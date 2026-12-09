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

const getJokes = (amount, categories) => {
    // Complete this function
};

const writeJokesToFile = (jokes) => {
    // Complete this function
};

const main = async () => {
    const environmentVars = getConfig();

    console.log(environmentVars);
};

main();

export { getConfig, getJokes, writeJokesToFile };
