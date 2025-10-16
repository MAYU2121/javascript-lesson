
// 基本編----------------------------------------------------------------

// Q1 変数
let nickname = "ごっしー";
let age = 28;
console.log('私のニックネームは' + nickname + 'です。年齢は' + age + '歳です。');

// Q2 配列
let languages = ["JavaScript", "PHP", "Ruby", "Python", "go"];
console.log('私の好きな言語は' + languages[0] + 'です。次は' + languages[3] + 'を勉強してみたいです。');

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
console.log((playerList[1].age + playerList[2].age + playerList[0].age) / 3);

// Q6 関数
function sayHello() {
  console.log('Hello');
}
sayHello();

sayHello = function () {
  console.log('World');
}
sayHello();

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
let calc = {
  add: function (x, y) {
    console.log(x + y);
  },
  subtract: function (x, y) {
    console.log(x - y);
  },
  multiply: function (x, y) {
    console.log(x * y);
  },
  divide: function (x, y) {
    console.log(x / y);
  }
};

calc.add(3,4);
calc.subtract(20,10);
calc.multiply(7,7);
calc.divide(10,2);

// Q9 返り値
function remainder(x,y){
  let num =  x % y;
  return num
}

let x = 5;
let y = 3;

console.log( x + 'を' + y + 'で割った余りは' + remainder(x,y) + 'です。');

// Q10 スコープ

// foo関数の中で定義されているlet x = 1;は、foo関数の中でしか参照されません。
// この変数の有効範囲のことををスコープと言います。
// 今回のような関数の内側で宣言した変数はローカル変数と言います。
// 反対に関数の外側で定義した変数はどこからでも参照可能で、グローバル変数と言います。

