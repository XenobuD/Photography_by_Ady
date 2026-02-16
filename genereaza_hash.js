// Exemplu de generare hash bcrypt pentru parola admin
// Rulează acest fișier o singură dată pentru a obține hash-ul

const bcrypt = require('bcryptjs');

const parola = 'introdu_aici_parola_ta';
const salt = bcrypt.genSaltSync(10);
const hash = bcrypt.hashSync(parola, salt);

console.log('Hash bcrypt pentru parola:', hash);
