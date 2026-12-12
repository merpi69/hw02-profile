// profile.js - მოკლე პროფილის ბარათი და ცვლადების ტიპების შემოწმება
const firstName = "Merab";
const cityName = "Lanchkhuti";
let completedSessions = 2;
let isPracticingDaily = true;

// მოგვიანებით ცვლადს ახალ მნიშვნელობას ვანიჭებთ (მაგ. +1 გავლილი ლექცია)
completedSessions = completedSessions + 1;

console.log(`Profile Card -> Name: ${firstName}, City: ${cityName}, Sessions done: ${completedSessions}, Daily practice: ${isPracticingDaily}`);

// სამი ცვლადის ტიპის ბეჭდვა
console.log("Type of firstName:", typeof firstName);
console.log("Type of completedSessions:", typeof completedSessions);
console.log("Type of isPracticingDaily:", typeof isPracticingDaily);