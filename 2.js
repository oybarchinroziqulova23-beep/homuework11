// Maqsad: Xo'jalik kirim va chiqimlarini saqlash uchun obyekt yaratish.
// Ishlar:Expenses nomli obyekt yaratish. Bu obyektning ichida 
// water, gas, electricity kabi xususiyatlar bo'ladi, ularning boshlang'ich qiymatlari 0 ga teng.
// Har bir xarajat turiga oid metodlar qo'shiladi, 
// bu metodlar orqali foydalanuvchi o'z xarajatlarini kirita olishi va o'chira olishi mumkin.

let Expenses = {
    water: 0,
    gas: 0,
    electricity: 0,
    addExpense: function(type, amount) {
        Expenses[type]=Expenses[type]+amount
        console.log(`${type} ga ${amount} qoshildi`)
    },

    removeExpense: function(type, amount) {
        Expenses[type]=Expenses[type]-amount
        console.log(`${type} dan ${amount} kamaydi`)
    },

    printMonthlyReport : function() {
        console.log("Joriy statistika")
        console.log(`Suv uchun oylik xarajat: $${this.water}`);
        console.log(`Gaz uchun oylik xarajat: $${this.gas}`);
        console.log(`Elektr energiyasi uchun oylik xarajat: $${this.electricity}`);
	}
}
Expenses.addExpense("water",200)
Expenses.addExpense("gas",170)
Expenses.addExpense("electricity",220)
Expenses.removeExpense("water",100)
Expenses.printMonthlyReport()
