function showTime(){
    var date = new Date();
    var hour = date.getHours();          
    var minutes = date.getMinutes();
    var seconds = date.getSeconds();

    var session = "AM";

    if(hour == 0){
        hour = 12;
    }

    if(hour > 12){
        hour = hour - 12;
        session = "PM";
    }
   
    // if hris 1,2,3,4,5,6,7,8,9 it should return 01, 02,02... instead 
    hour = (hour<10)?"0"+hour:hour;
    minutes = (minutes<10)?"0"+minutes:minutes
    seconds = (seconds<10)?"0"+seconds:seconds
    
    // 0:0:0
    var time = hour+":"+minutes+":"+seconds+" "+session;
    // set the time value into the h1#time element 
    document.getElementById("time").innerText = time;
    // call the showtime function every 1second, it rus after 1seconds
    setTimeout(showTime, 1000);

}