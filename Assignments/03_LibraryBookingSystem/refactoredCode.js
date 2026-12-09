// Here you will write your solution. Good luck!
const readers = [
    { name: "Viki Ezra", isPremium: true, email: "vikiezra@email.com" },
    { name: "Yossi Levi", isPremium: false, email: "YossiL@email.com" },
    { name: "Nani Dufesh", isPremium: true, email: "DufiDufi@email.com" },
];

const recommendedBooks = [
    ["The Alchemist", "The Prophet"],
    ["Omelette Bread", "Heroes Of Israel 24"],
    ["The Little Prince", "How to write good course assignments"],
];

const getReader = async (id) => {
    return await new Promise((resolve) => {
        setTimeout(() => {
            const reader = readers[id];
            console.log("Reader:", reader);

            if (reader.isPremium) {
                resolve({
                    id: id,
                    reader: reader,
                });
            }
        }, 3000);
    });
};

const getRecommendedBooks = async (id, reader) => {
    return await new Promise((resolve) => {
        setTimeout(() => {
            const books = recommendedBooks[id];
            console.log("Recommended books:", books);

            const email = reader.email;

            resolve({
                email: email,
                books: books,
            });
        }, 4000);
    });
};

const reserveBooks = async (email, books) => {
    return await new Promise((resolve) => {
        setTimeout(() => {
            console.log(`Reserving books ${books} for ${email}...`);
            resolve();
        }, 2000);
    });
};

const main = async (id) => {
    await getReader(id)
        .then(async (readerObj) => {
            return await getRecommendedBooks(readerObj.id, readerObj.reader);
        })
        .then(async (emailBooksObj) => {
            return await reserveBooks(emailBooksObj.email, emailBooksObj.books);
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
