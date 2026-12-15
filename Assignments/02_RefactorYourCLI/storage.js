import fs from "fs/promises";
import { SuccessStates, printLog } from "./utils.js";

const ENCODING_TYPE = "utf8";
const TASKS_FILE_NAME = "./tasks.json";

const saveTasks = (tasks) => {
    const tasksData = JSON.stringify(tasks);

    fs.writeFile(TASKS_FILE_NAME, tasksData, ENCODING_TYPE, (err) => {
        if (err) {
            const errStatus = SuccessStates.Error;
            const errMsg = `Couldn't edit array: ${err}.`;

            printLog(errStatus, errMsg);
        }

        const sucStat = SuccessStates.Success;
        const sucMsg = "Inserted data successfully!";

        printLog(sucStat, sucMsg);
    });
};

const loadTasks = async () => {
    try {
        const data = String(await fs.readFile(TASKS_FILE_NAME, ENCODING_TYPE));
        
        return data;
    } catch (err) {
        return [];
    }
};

export { loadTasks, saveTasks };
