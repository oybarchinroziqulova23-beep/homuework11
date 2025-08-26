// Biror matn qabul qilib, unda nechta harf va raqam borligini hisoblaydigan funksiya yozing.
//  Natijani obyekt sifatida qaytaring.

function countAll(str){
    let obj = { harflar: 0, raqamlar: 0 };
    let newStr = str.replaceAll(" ", "")
    for (let char of newStr){
        if(isNaN(char)){
            obj["harflar"]+=1
        }
        else{
            obj["raqamlar"]+=1
        }
    }
    return obj
}
console.log(countAll("Hello World"))
console.log(countAll("H3ll0 Wor1d")) 
console.log(countAll("149990")) 
