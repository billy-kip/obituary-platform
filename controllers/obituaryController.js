const db = require("../models/db");

// Submit obituary
exports.submitObituary = (req, res) => {

    const {
        name,
        date_of_birth,
        date_of_death,
        content,
        author
    } = req.body;

    if (!name || !date_of_birth || !date_of_death || !content || !author) {
        return res.status(400).send("All fields are required.");
    }

    if (new Date(date_of_death) < new Date(date_of_birth)) {
        return res.status(400).send("Date of death cannot be before date of birth.");
    }

    const slug =
        name.toLowerCase()
            .trim()
            .replace(/\s+/g, "-")
            .replace(/[^\w-]/g, "") +
        "-" +
        Date.now();

    const sql = `
        INSERT INTO obituaries
        (name, date_of_birth, date_of_death, content, author, slug)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [name, date_of_birth, date_of_death, content, author, slug],
        (err) => {

            if (err) {
                console.error(err);
                return res.status(500).send("Database Error");
            }

            res.redirect("/view_obituaries");

        }
    );

};

// View all obituaries
exports.viewObituaries = (req, res) => {

    const sql = `
        SELECT *
        FROM obituaries
        ORDER BY submission_date DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.error(err);
            return res.status(500).send("Database Error");
        }

        res.render("view_obituaries", {
            obituaries: results
        });

    });

};

// View one obituary
exports.viewSingleObituary = (req, res) => {

    const slug = req.params.slug;

    db.query(
        "SELECT * FROM obituaries WHERE slug = ?",
        [slug],
        (err, results) => {

            if (err) {
                console.error(err);
                return res.status(500).send("Database Error");
            }

            if (results.length === 0) {
                return res.status(404).send("Obituary not found.");
            }

            res.render("single_obituary", {
                obituary: results[0]
            });

        }
    );

};

// Show edit form
exports.editObituaryForm = (req, res) => {

    const id = req.params.id;

    db.query(
        "SELECT * FROM obituaries WHERE id = ?",
        [id],
        (err, results) => {

            if (err) {
                console.error(err);
                return res.status(500).send("Database Error");
            }

            if (results.length === 0) {
                return res.status(404).send("Obituary not found.");
            }

            res.render("edit_obituary", {
                obituary: results[0]
            });

        }
    );

};

// Update obituary
exports.updateObituary = (req, res) => {

    const id = req.params.id;

    const {
        name,
        date_of_birth,
        date_of_death,
        content,
        author
    } = req.body;

    const sql = `
        UPDATE obituaries
        SET
            name = ?,
            date_of_birth = ?,
            date_of_death = ?,
            content = ?,
            author = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            name,
            date_of_birth,
            date_of_death,
            content,
            author,
            id
        ],
        (err) => {

            if (err) {
                console.error(err);
                return res.status(500).send("Database Error");
            }

            res.redirect("/view_obituaries");

        }
    );

};

// Delete obituary
exports.deleteObituary = (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM obituaries WHERE id = ?",
        [id],
        (err) => {

            if (err) {
                console.error(err);
                return res.status(500).send("Database Error");
            }

            res.redirect("/view_obituaries");

        }
    );

};
// Search Obituaries
exports.searchObituaries = (req, res) => {

    const keyword = req.query.keyword;

    const sql = `
        SELECT *
        FROM obituaries
        WHERE name LIKE ?
        ORDER BY submission_date DESC
    `;

    db.query(sql, [`%${keyword}%`], (err, results) => {

        if (err) {
            console.error(err);
            return res.status(500).send("Database Error");
        }

        res.render("view_obituaries", {
            obituaries: results
        });

    });

};