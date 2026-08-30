const express = require("express");
const fs = require("node:fs");

const app = express();
const port = 3000;

app.use(express.json());

app.post("/user", (req, res) => {
    const { id, name, age, email } = req.body;

    fs.readFile("users.json", "utf8", (err, data) => {

        if (err) {
            return res.status(500).json({ message: "Cannot read users file" });
        }

        const users = JSON.parse(data);

        const userExist = users.find((user) => {
            return user.email == email;
        });

        if (userExist) {
            return res.status(409).json({ message: "Email already exists" });
        }

        const newUser = {
            id,
            name,
            age,
            email
        };

        users.push(newUser);

        fs.writeFile("users.json", JSON.stringify(users, null, 2), (err) => {
            if (err) {
                return res.status(500).json({
                    message: "Cannot add user to file"
                });
            }
            res.status(201).json({
                message: "User added successfully",
                user: newUser
            });
        }
        );
    });

});

app.patch("/user/:id", (req, res) => {

    const userID = req.params.id;
    const { name, age, email } = req.body;

    fs.readFile("users.json", "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Cannot read users file" });
        }
        const users = JSON.parse(data);

        const userExist = users.find((user) => {
            return user.id == userID;
        });

        if (!userExist) {
            return res.status(404).json({ message: "User not found" });
        }

        if (name !== undefined) {
            userExist.name = name;
        }

        if (age !== undefined) {
            userExist.age = age;
        }

        if (email !== undefined) {
            userExist.email = email;
        }

        fs.writeFile("users.json", JSON.stringify(users, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ message: "Cannot update users file" });
            }
            res.status(200).json({ message: "User updated successfully", user: userExist });
        }
        );
    });
});

app.delete("/user/:id", (req, res) => {

    const userID = req.params.id;

    fs.readFile("users.json", "utf8", (err, data) => {

        if (err) {
            return res.status(500).json({ message: "Cannot read users file" });
        }

        const users = JSON.parse(data);

        const userExist = users.find((user) => {
            return user.id == userID;
        });

        if (!userExist) {
            return res.status(404).json({ message: "User not found" });
        }

        const updatedUsers = users.filter((user) => {
            return user.id != userID;
        });

        fs.writeFile("users.json", JSON.stringify(updatedUsers, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ message: "Cannot delete user from file" });
            }
            res.status(200).json({ message: "User deleted successfully" });
        }
        );
    });
});

app.get("/user/getByName", (req, res) => {

    const name = req.query.name;

    fs.readFile("users.json", "utf8", (err, data) => {

        if (err) {
            return res.status(500).json({ message: "Cannot read users file" });
        }

        const users = JSON.parse(data);

        const user = users.find((user) => {
            return user.name == name;
        });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(user);
    });
});

app.get("/user", (req, res) => {

    fs.readFile("users.json", "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Cannot read users file" });
        }

        const users = JSON.parse(data);

        res.status(200).json(users);
    });
});

app.get("/user/filter", (req, res) => {

    const minAge = req.query.age;

    fs.readFile("users.json", "utf8", (err, data) => {

        if (err) {
            return res.status(500).json({ message: "Cannot read users file" });
        }

        const users = JSON.parse(data);

        const filteredUsers = users.filter((user) => {
            return user.age >= minAge;
        });

        res.status(200).json(filteredUsers);
    });
});

app.get("/user/:id", (req, res) => {

    const userID = req.params.id;

    fs.readFile("users.json", "utf8", (err, data) => {

        if (err) {
            return res.status(500).json({message: "Cannot read users file"});
        }

        const users = JSON.parse(data);

        const user = users.find((user) => {
            return user.id == userID;
        });

        if (!user) {
            return res.status(404).json({message: "User not found"});
        }

        res.status(200).json(user);
    });
});

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});