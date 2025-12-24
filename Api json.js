let data = '{ "fact": "Cats are cute", "length": 15 }'; // JSON string

console.log(data);

let validres = JSON.parse(data); // converted into the  js object 

console.log(validres);


let student = { // js object to JSON format

    name: "ritwik dubey ",
    classs: "12th"

};
console.log(JSON.stringify(student));




//API     fetch method...


let apiurl = "https://catfact.ninja/fact"

fetch(apiurl) // first fetch method me api ki URL dalne ge  
    // ---jo ki hmko ek promise object degi



.then((res) => {

        console.log("the API response is ", res);
        return res.json(); // jo response ayega usko 
        // .json method se ham readable/json format me convert krenge  

    }).then((data) => {
        console.log("the data 1 is  = ", data.fact); // print  the data 
        return fetch(apiurl); // NEXT data ke liye fetch method use krenge ...
    })
    .then((res) => {
        return res.json();
    })

.then((data2) => {
    console.log("the data  2 is  =", data2.fact)
    return fetch(apiurl);


}).then((res) => {
    return res.json();
})

.then((data3) => {
    console.log("the data 3 is =", data3.fact);
})

.catch((err) => {
    console.log("the ERROR is detected --", err);

})





console.log(apiurl);
console.log(fetch(apiurl));




console.log("I am  very happy");