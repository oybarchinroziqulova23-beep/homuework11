// Bir funksiya yarating, bu funksiya matnlar ro'yxatini qabul qilib, 
// faqatgina ichida raqamlar bo'lgan matnlarni saqlagan yangi ro'yxatni qaytaradi. 
// Agar raqamlar bo'lgan matnlar bo'lmasa, bo'sh ro'yxat qaytariladi. Misol uchun:

    function numInStr(arr){
        let res = arr.filter(str => /\d/.test(str))
        return res
    }
    console.log(numInStr(["1a", "a", "2b", "b"]))