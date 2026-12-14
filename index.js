var n = Math.floor(Math.random() * 100) + 1;

document.getElementById("btn").addEventListener("click", function ()
{
    var top;
    var bottom;
    var audioPath;
    document.getElementById("score").innerHTML = n + "%";
    if(n <= 40)
    {
        top = "./images/Dude-top.gif";
        bottom = "./images/Dude-bottom.gif";
        audioPath = "./audio/dude-1-40.mp3";
    }
    else if(n > 40 && n < 80)
    {
        top = "./images/KIKK-top.gif";
        bottom = "./images/KIKK-bottom.gif";
        audioPath = "./audio/KIKK-41-79.mp3";
    }
    else
    {
        top = "./images/pranushka-top.gif";
        bottom = "./images/Pranushka-bottom.gif";
        audioPath = "./audio/prabhas-80-100.mp3";
    }
    var audio = new Audio(audioPath);
    setTimeout(function (){
        document.getElementById("find1").setAttribute("src", top);
    document.getElementById("find2").setAttribute("src", top);
    document.getElementById("bottom-img").setAttribute("src", bottom);
    }, 1000);
    audio.play();

});

