import fs from "fs";

const ENCODING_TYPE = "utf8";

const saveTasks = (tasks) => {
    const tasksFileName = "./tasks.json";

    const tasksData = JSON.stringify(tasks);

    fs.writeFileSync(tasksFileName, tasksData, ENCODING_TYPE);
    console.log("Appended data to flie uccessfully.");
};

const loadTasks = () => {
    const tasksJsonFile = "./tasks.json";

    try {
        const data = fs.readFileSync(tasksJsonFile, ENCODING_TYPE);
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
};

export { loadTasks, saveTasks };
