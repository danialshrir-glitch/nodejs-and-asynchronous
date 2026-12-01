import inquirer from "inquirer";

export const main = () => {
    inquirer
        .prompt([
            {
                type: "rawlist",
                message: "Choose the action you would like to choose:",
                name: "action",
                choices: [
                    "Create a new task",
                    "View all tasks",
                    "View a specific task",
                    "Update a task",
                    "Delete a task",
                    "Mark a task as done",
                    "Mark a task as not done",
                    "Close application",
                ],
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
