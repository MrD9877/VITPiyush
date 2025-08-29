import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
dotenv.config();

const userId = "piyush_tuteja_13122001";
const email = "piyush.tuteja2022@vitstudent.ac.in";
const roll_number = "22BCB0054";

const app = express();
const port = 3000;

app.use(
  express.json({
    type: ["application/json", "text/plain"],
  })
);

app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

app.post("/bfhl", (req, res) => {
  const arr = req.body.data;
  if (!arr || !Array.isArray(arr))
    return res.status(400).send({
      is_success: false,
      user_id: userId,
      email: email,
      roll_number: roll_number,
    });
  const numbers = arr.filter((item) => !isNaN(item));
  const alphabets = arr.filter((item) => isNaN(item) && /^[a-zA-Z]+$/.test(item));
  const special_characters = arr.filter((item) => {
    return isNaN(item) && !/^[a-zA-Z]+$/.test(item);
  });
  const sum = numbers.reduce((acc, num) => Number(acc) + Number(num), 0);
  const odd = numbers.filter((item) => Number(item) % 2 !== 0);
  const even = numbers.filter((item) => Number(item) % 2 === 0);
  const conString = [];
  let n = 0;
  for (let i = alphabets.length - 1; i >= 0; i--) {
    const string = alphabets[i];
    console.log(string);
    const temp = string.split("").reverse();
    for (let j = 0; j < temp.length; j++) {
      const isOdd = n % 2 === 0;
      if (isOdd) {
        conString.push(temp[j].toUpperCase());
      } else {
        conString.push(temp[j].toLowerCase());
      }
      n++;
    }
  }

  return res
    .send({
      is_success: true,
      user_id: userId,
      email: email,
      roll_number: roll_number,
      alphabets: alphabets,
      sum: sum,
      concat_string: conString.join(""),
      special_characters: special_characters,
      odd_numbers: odd,
      even_numbers: even,
    })
    .status(200);
});
