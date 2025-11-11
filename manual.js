const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
let arr = [ "foo", "bar", "baz" ];
function convertDate() {
  try {
    rl.question("Silakan masukan tanggal (DD-MM-YYYY): ", (answer) => {
      if (answer.length !== 10 || answer[2] !== "-" || answer[5] !== "-") {
        console.log(" Format tanggal salah");
        return rl.close();
      }

      const day = Number(answer.slice(0, 2));
      const month = Number(answer.slice(3, 5));
      const year = Number(answer.slice(6));

      // Validasi dasar
      if (
        isNaN(day) ||
        isNaN(month) ||
        isNaN(year) ||
        day < 1 ||
        month < 1 ||
        month > 12 ||
        year.toString().length !== 4
      ) {
        console.log(" Tanggal tidak valid");
        return rl.close();
      }

      //  Tambahkan ini supaya tidak error karena try-catch
      console.log(answer);
      rl.close();
    });
  } catch (err) {
    console.log("Format tanggal salah");
  }
}

convertDate();
