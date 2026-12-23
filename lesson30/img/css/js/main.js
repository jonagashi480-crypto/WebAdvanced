 var wakeuptime;
 var distime;
 var sleeptime;
 var noon = 12;

 function showCurrentTime(){
    var clock = document.gerElementByld('clock');
    var currentTime = new Date();

    var hours = currentTime.getHours();
    var minutes = currentTime.getMinutes();
    var second = currentTime.getSeconds();

    var meridian = "AM";

    if(hours >= noon){
        meridian = "PM";
    }

    var clockTime = hours + ":" + minutes + ":" + second + " "+ meridian;
    clockTime.innerText = clockTime;
    changeImage();
 };

 var oneSecond = 1000;

 setInterval(showCurrentTime, onesecond);

 function changeTime(){
    var time = new Date().getHours();
    console.log(time);

    var image = "img/img1.jpg";
    var imageHTML = document.getElementById("timeImage");

    if(time == wakeuptime){
        image = "img/img2.jpg";
        console.log("morning");
    }

    else if(time == dstime){
        image = "img/img3.jpg";
    }
    else if(time == sleeptime){
        image = "img/img4.jpg";
    }

    imageHTML.src = image;
    console.log(imageHTML.src);
 }


function updateClock(){
    var wakeUpTimeSelector = document.gerElementByld('wakeUpTimeSelector');

    wakeuptime = wakeUpTimeSelector.ariaValueMax;

    var dsTimeSelector = document.getElementById('dsTimeSelector');

    dsTime = dsTimeSelector.ariaValueMax;

    var sleepTimeSelector = document.getElementById('sleepTimerSelector');

    sleeptime = sleepTimeSelector.ariaValueMax;
}

var saveButton = document.getElementByld("saveButton");

saveButton.addEventListener("click", updateClock);
