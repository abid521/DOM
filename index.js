// let userName = {
//   firstName: "sam",
//   lastName: "fernandes",
// };



// let str = JSON.stringify(userName);

// console.log(str, typeof str);

// let str2 = JSON.parse(str);

// console.log(str2, typeof str2);

// localStorage.setItem(
//   'name', 'abid',
// );

// localStorage.setItem(
//   'lastName', 'ahmad',
// );

// console.log(localStorage.getItem('name'));

// console.log(localStorage.getItem('lastName'));


// let product = {
//   name: 'tshirt',
//   price: 861,
//   rating: {
//     stars: 4.3,
//     noOfReviews: 456,
//   }
// };

// localStorage.setItem('product', JSON.stringify(product));

// let storedProduct = JSON.parse(localStorage.getItem("product"));

// console.log(storedProduct);

// let userName = {
//   firstName: "sam",
//   lastName: "fernandes",
// };

// localStorage.setItem('userName', JSON.stringify(userName));

// let newobj = JSON.parse(localStorage.getItem("userName"));

// console.log(newobj);

// localStorage.clear();


// let myInfo = {
//   myName: "abid",
//   address: "khore sherabad",
//   class: '12th'
// };

// localStorage.setItem('myInfo', JSON.stringify(myInfo));

// let newInfo = JSON.parse(localStorage.getItem('myInfo'));

// console.log(newInfo);


// let myDate = new Date();

// console.log(myDate);


// console.log(myDate.getTime());

// console.log(myDate.getFullYear());

// console.log(myDate.getDay());

// console.log(myDate.getMinutes());

// console.log(myDate.getHours());



let div = document.createElement('div');

div.innerText = "this is the child"

let fine = document.querySelector('#opps');

fine.appendChild(div);

fine.removeChild(div);