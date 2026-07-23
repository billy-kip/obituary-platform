document.getElementById("obituaryForm").addEventListener("submit", function (e) {

    const name = document.getElementById("name").value.trim();
    const dob = document.getElementById("date_of_birth").value;
    const dod = document.getElementById("date_of_death").value;
    const content = document.getElementById("content").value.trim();
    const author = document.getElementById("author").value.trim();

    if (name.length < 3) {
        alert("Name must be at least 3 characters.");
        e.preventDefault();
        return;
    }

    if (author.length < 3) {
        alert("Author name must be at least 3 characters.");
        e.preventDefault();
        return;
    }

    if (content.length < 20) {
        alert("Obituary content must be at least 20 characters.");
        e.preventDefault();
        return;
    }

    if (new Date(dod) < new Date(dob)) {
        alert("Date of death cannot be before date of birth.");
        e.preventDefault();
        return;
    }

});