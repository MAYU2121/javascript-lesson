
// 基本編----------------------------------------------------------------

// Q1 変数
let nickname = "ごっしー";
let age = 28;
console.log('私のニックネームは' + nickname + 'です。年齢は' + age + '歳です。');

// Q2 配列
let languages = ["JavaScript", "PHP", "Ruby", "Python", "go"];
console.log(`私の好きな言語は ${languages[0]} です。次は ${languages[3]} を勉強してみたいです。`);
// console.log('私の好きな言語は' + languages[0] + 'です。次は' + languages[3] + 'を勉強してみたいです。');

// Q3 オブジェクト
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
console.log(user.age);

// Q4 配列 × オブジェクト
let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];
console.log(playerList[1].favorites[1]);

// Q5 四則演算
let totalAge = playerList.reduce((sum, player) => sum + player.age, 0) / playerList.length;
console.log(totalAge);

// Q6 関数
function sayHello() {
  console.log('Hello');
}
sayHello();

let sayWorld = function () {
  console.log('World');
}
sayWorld();

// Q7 メソッド
// let user = {
//   name: 'John',
//   age: 26,
//   bloodType: 'A',
//   favorite: 'card',
// };
// console.log(user.age);
user.birthday = '2000-09-27';
console.log(user.birthday);
user.sayHello = function () { console.log('Hello'); };
user.sayHello();

// Q8 引数
let calc = {};

calc.add = function (x, y) {
  console.log(x + y);
};
calc.subtract = function (x, y) {
  console.log(x - y);
};
calc.multiply = function (x, y) {
  console.log(x * y);
};
calc.divide = function (x, y) {
  console.log(x / y);
};

calc.add(3, 4);
calc.subtract(20, 10);
calc.multiply(7, 7);
calc.divide(10, 2);

// Q9 返り値
function remainder(x, y) {
  let num = x % y;
  return num
}

let x = 5;
let y = 3;

console.log(x + 'を' + y + 'で割った余りは' + remainder(x, y) + 'です。');

// Q10 スコープ

// foo関数の中で定義されているlet x = 1;は、foo関数の中でしか参照されません。
// この変数の有効範囲のことををスコープと言います。
// 今回のような関数の内側で宣言した変数はローカル変数と言います。
// 反対に関数の外側で定義した変数はどこからでも参照可能で、グローバル変数と言います。

// 応用編----------------------------------------------------------------

// Q1 標準組み込みオブジェクト
let int = Math.floor(Math.random() * 10);
console.log(int);

// Q2 コールバック関数
setTimeout(() => {
  console.log("Hello World!");
}, 3000);

// Q3 if
function getInt(num) {

  if (num > 0) {
    console.log('num is greater than 0');
  } else if (num < 0) {
    console.log('num is less than 0');
  } else {
    console.log('num is 0');
  }
}
getInt(10);
getInt(-5);
getInt(0);

// Q4 for
let numbers = [];
for (i = 0; i <= 99; i++) {
  numbers.push(i);
}

console.log(numbers);

// Q5 for × if
let mixed = [4, '2', 5, '8', '9', 0, 1.5];

for (let i = 0; i < mixed.length; i++) {

  if (typeof mixed[i] !== 'number') {
    console.log('not number');
  } else if (!Number.isInteger(mixed[i])) {
    console.log('decimal');
  } else if (mixed[i] % 2 === 0) {
    console.log('even');
  } else {
    console.log('odd');
  }
}

