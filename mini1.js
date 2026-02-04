let names = "Quý, Nam, Lan, Hùng, Nam";
let students = names.split(", ")
console.log("Mảng students: ", students);

students.reverse();
console.log("Mảng sau khi đảo ngược là: ", students);

if (students.includes("Lan")) {
    console.log("Tên Lan có trong mảng");
} else {
    console.log("Tên Lan không có trong mảng");
}

let indexNam = students.indexOf("Nam");
console.log("Vị trí đầu tiên của Nam là: ", indexNam);