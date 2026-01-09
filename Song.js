let l1 = "I only see my goals, I don't believe in failure";
let l2 = "Cause I know the smallest voices, they can make it major";
let l3 = "I got my boys with me, at least those in favor";
let l4 = "And if we don't meet before I leave, I hope I'll see you later";

for (let i = 0; i < l1.length; i++) {
    let c = l1.charAt(i);
    setTimeout(() => {
        process.stdout.write(c);
    }, i * 70);
}
setTimeout(() => {
    console.log("")
}, 3500)
setTimeout(() => {
    for (let i = 0; i < l2.length; i++) {
        let c = l2.charAt(i);
        setTimeout(() => {
            process.stdout.write(c);
        }, i * 70);
    }
}, 3500)
setTimeout(() => {
    console.log("")
}, 7500)
setTimeout(() => {
    for (let i = 0; i < l3.length; i++) {
        let c = l3.charAt(i);
        setTimeout(() => {
            process.stdout.write(c);
        }, i * 80);
    }
}, 7500)
setTimeout(() => {
    console.log("")
}, 11500)
setTimeout(() => {
    for (let i = 0; i < l4.length; i++) {
        let c = l4.charAt(i);
        setTimeout(() => {
            process.stdout.write(c);
        }, i * 70);
    }
}, 11500)






