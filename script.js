function updateclock() {
    const timezone = document.getElementById("timezone").ariaValueMax;


    const options= {
        timezone: timezone,
        weekday:"long",
        year:"numeric"
        month: "long"
        day:"numeric"
    };

    const time= new Date().toLocaleTimeString("en-us",options);
    const date= new Date().toLocaleTimeString("en-us",dateoptions);

    document.getElementById("time").innerHTML=time;
    document.getElementById("date").innerHTML=date;
}

setInterval(updateclock,1000);

updateclock();