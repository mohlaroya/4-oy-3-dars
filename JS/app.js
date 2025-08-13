function Timer(minut) {
    const jamiSekund = minut * 60;
    let qolganSekund = jamiSekund;

    const interval = setInterval(() => {
        const min = String(Math.floor(qolganSekund / 60)).padStart(2, "0");
        const sek = String(qolganSekund % 60).padStart(2, "0");

        console.log(`${min}:${sek}`);

        if (qolganSekund <= 0) {
            clearInterval(interval);
            console.log("Taymer tugadi!");
        }

        qolganSekund--;
    }, 1000);
}

console.log(Timer(4));



// function superTimer(minut) {
//     let vaqt = minut * 60; 
//     let umumiy = vaqt; 

//     const tugashOvozi = new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg");
   
//     const tiktakOvozi = new Audio("https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg");

//     let taymer = setInterval(() => {
//         let m = Math.floor(vaqt / 60).toString().padStart(2, "0");
//         let s = (vaqt % 60).toString().padStart(2, "0");

        
//         let foiz = Math.floor(((umumiy - vaqt) / umumiy) * 20); 
//         let progress = "█".repeat(foiz) + "░".repeat(20 - foiz);

        
//         console.clear();
//         console.log(`%c${m}:${s}  %c${progress}`,
//             "color: red; font-size: 20px;",
//             "color: green; font-size: 16px;"
//         );

        
//         if (vaqt > 0) {
//             tiktakOvozi.currentTime = 0;
//             tiktakOvozi.play();
//         }

        
//         if (vaqt <= 0) {
//             clearInterval(taymer);
//             tugashOvozi.play();
//             console.clear();
//             console.log("%c Taymer tugadi! ", "color: gold; font-size: 18px;");
//         }

//         vaqt--;
//     }, 1000);
// }


// superTimer(1);


