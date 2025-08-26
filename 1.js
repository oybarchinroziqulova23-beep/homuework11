// Biz to-do ro'yxatini boshqarish uchun obyekt yaratamiz.
// Bu obyekt ro'yxat elementlarini saqlash, yangi vazifa qo'shish,
// vazifa o'chirish va ro'yxatni konsol orqali ko'rish kabi metodlarga ega bo'lsin.
let tasks=[]

toDoList = {

    addtask: function(task){
        tasks.push(task)
        console.log( `tasks ga "${task}" taski qo'shildi`)
    },

    removeTask: function(id){
        tasks.splice(id,1)
        console.log(`tasks dan ${id}-indexdsagi task o'chirildi`)
    },

    printTask: function(){
        for (let task of tasks){
            console.log(task)
        }

    }
}
toDoList.addtask("Kitob o'qish")
toDoList.addtask("Ovqat qilish")
toDoList.addtask("Uy tozalash")
toDoList.printTask()
toDoList.removeTask(1)
toDoList.printTask()