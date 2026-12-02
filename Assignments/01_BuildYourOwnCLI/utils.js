const checkDetails = (title, description) => {
    const validTitleChars = /^[a-zA-Z\s]/;
    const validDescriptionTitle = /^[a-zA-Z0-9\s\.\'\"]/;

    return validTitleChars.test(title) && validDescriptionTitle.test(description);
};

export { checkDetails };
