import inquirer from "inquirer";

const AllActions = Object.freeze({
    CreateTask: "Create a new task",
    ViewTasks: "View all tasks",
    ViewSpecificTask: "View a specific task",
    UpdateTask: "Update a task",
    DeleteTask: "Delete a task",
    MarkAsDone: "Mark a task as done",
    MarkAsNotDone: "Mark a task as not done",
    Exit: "Close application",
});

export const main = () => {
    inquirer
        .prompt([
            {
                type: "rawlist",
                message: "Choose the action you would like to choose:",
                name: "action",
                choices: Object.keys(AllActions).map((i) => AllActions[i]),
            },
        ])
        .then((answers) => {
            console.log(answers);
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
