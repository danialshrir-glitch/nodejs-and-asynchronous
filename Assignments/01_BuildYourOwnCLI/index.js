import inquirer from "inquirer";
import { createTask, getTasks, getTask, updateTask, deleteTask, markTaskAsDone, markTaskAsNotDone } from "./todo.js";

const AvailableActions = Object.freeze({
    CreateTask: "Create a new task",
    ViewTasks: "View all tasks",
    ViewSpecificTask: "View a specific task",
    UpdateTask: "Update a task",
    DeleteTask: "Delete a task",
    MarkAsDone: "Mark a task as done",
    MarkAsNotDone: "Mark a task as not done",
    Exit: "Close application",
});

export const chooseAction = (action) => {
    switch (action) {
        case AvailableActions.Exit:
            console.log("Bye...");
            break;
        default:
            console.log("An invalid action. Choose one of the requested ones.");
            main();
    }
};

export const main = () => {
    inquirer
        .prompt([
            {
                type: "rawlist",
                message: "Choose the action you would like to choose:",
                name: "action",
                choices: Object.keys(AvailableActions).map((i) => AvailableActions[i]),
            },
        ])
        .then((action) => {
            chooseAction(action.action);
        })
        .catch((error) => {
            if (error.isTtyError) {
                console.error(`Couldn't render in current environment: ${error}`);
            } else {
                console.error(`Error on prompt: ${error}`);
            }
        });
};

main();
