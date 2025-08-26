// Har bir narsa uchun qo'llaniladigan 6% soliqni hisobga olgan holda, 
// sotib olingan mahsulotlar soniga ko'ra jami narxni hisoblovchi funksiya yarating

 let checkout = [
  { desc: "kartoshka chiplari", prc: 2, qty: 2, taxable: false },
  { desc: "gazlangan suv", prc: 3, qty: 2, taxable: false },
  { desc: "qog'oz idishlar", prc: 5, qty: 1, taxable: true }
]

function countTotalPrice(arr){
    let sum=0
    for ( let obj of arr){
        let total=1
        total=obj.prc*obj.qty
        if (obj.taxable){
            total=total*1.06
        }
        sum+=total
    }
    return sum
}
console.log(countTotalPrice(checkout))