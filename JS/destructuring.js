const student = {
    name: "karan",
    class: 9,
    age: 14,
    subjects: ["hindi", "english", "math", "science"],
    username: "karan123",
    password: 1236,
};

const { username: user, password: pass } = student;
console.log(user);