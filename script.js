// 1. kitchen (order lainay wala function)
function orderBurger(token) {
    console.log("1.burger kitchen mai ban rha ha....");
    //burger ban gaya ! ab token (callback )ko awaz do
    token();
}

// 2. customer (burger khanay wala function)
function eatBurger() {
    console.log("2.yum!burger taiyar hai aur hum kha rhay han...");

}

// 3.counter par order dena aur sth main callback bhjkna
orderBurger(eatBurger);

// // video downloading callback

// function videoDownloading(promt) {
//     console.log("video download hurhi ha...");
//     promt();
// }
// function finished() {
//     console.log("video download hogae ha!");
// }
// videoDownloading(finished);

// 1. video download karnya wala main function 
function youtubeDownloader(videoName,callback) {
    console.log("1.'" + videoName + "' download hona shuru hogayi......");

    //setTimeout lagaya taakay 3 seconds ka time lagay
    setTimeout(() => {
        console.log("3 . video 100% download hopgai !");

        let fileSize = "45 MB";
        callback(fileSize);
    }, 3000); // 3 second ka wait
}
  //2. 
function showNotification(size){
    console.log("4.notificatio video gallery main dopwnload hogai ha! size:" + size);
}

// 3.
console.log("start");

youtubeDownloader("tom and jerry cartoon " , showNotification);

console.log( "2. main ruka nahi, main doosar comment parh rha hon...");