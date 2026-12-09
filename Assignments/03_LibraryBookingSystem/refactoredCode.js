// Here you will write your solution. Good luck!
const readers = [
    { name: "Viki Ezra", isPremium: true, email: "vikiezra@email.com" },
    { name: "Yossi Levi", isPremium: false, email: "YossiL@email.com" },
    { name: "Nani Dufesh", isPremium: true, email: "DufiDufi@email.com" },
];

const myPromise = new Promise((resolve, reject) => {});

const recommendedBooks = [
    ["The Alchemist", "The Prophet"],
    ["Omelette Bread", "Heroes Of Israel 24"],
    ["The Little Prince", "How to write good course assignments"],
];

const getReader = (id) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const reader = readers[id];
            console.log("Reader:", reader);

            if (reader.isPremium) {
                resolve(id, reader);
            }
        }, 3000);
    });
};

const getRecommendedBooks = (id, reader) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const books = recommendedBooks[id];
            console.log("Recommended books:", books);

            const email = reader.email;

            resolve(email, books);
        }, 4000);
    });
};

const reserveBooks = (email, books) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`Reserving books ${books} for ${email}...`);
            resolve();
        }, 2000);
    });
};

const main = (id) => {
    getReader(id)
        .then((id, reader) => {
            getRecommendedBooks(id, reader);
        })
        .then((email, books) => {
            reserveBooks(email, books);
        })
        .then(() => {
            console.log("Books reserved...");
        })
        .catch((err) => {
            console.error(`Error while running program: ${err}`);
        });
};

main(0);

export { getReader, getRecommendedBooks, main, reserveBooks };
