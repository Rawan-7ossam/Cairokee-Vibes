var audio = document.querySelector("audio");
var durationRange = document.getElementById("duration-range");
var currentTime = document.getElementById("current-time");
var durationValue = document.getElementById("duration-value");

var backwardBtn = document.getElementById("backward");
var playBtn = document.getElementById("play");
var pauseBtn = document.getElementById("pause");
var stopBtn = document.getElementById("stop");
var forwardBtn = document.getElementById("forward");


var muteBtn = document.getElementById("mute");
var volumeRange = document.getElementById("volume-range");
var rate = document.getElementById("rate");

var index = 0;
var image = document.getElementById("image");
var title = document.getElementById("title");


var audios = [
    {
        title: "Samurai",
        audio: "audios/audio1.mp3",
        image: "images/img1.PNG"
    },
    {
        title: "Nefsi A7bk",
        audio: "audios/audio2.mp3",
        image: "images/img2.PNG"
    },
    {
        title: "Ya Abyd Ya Eswd",
        audio: "audios/audio3.mp3",
        image: "images/img3.PNG"
    }
]


function loadAudios (index){
    audio.src = audios[index].audio;
    image.src = audios[index].image;
    title.innerHTML = audios[index].title;
}




audio.addEventListener("loadedmetadata" , function(){
    var minutes = Math.floor(audio.duration / 60);
    var seconds = Math.floor(audio.duration % 60)
    durationValue.innerHTML = (minutes < 10 ? ("0" + minutes) : minutes) + ":" + (seconds < 10 ? ("0" + seconds) : seconds) 
})

audio.addEventListener("timeupdate" , function () {

    var minutes = Math.floor(audio.currentTime / 60)
    var seconds = Math.floor(audio.currentTime % 60)
    currentTime.innerHTML =  (minutes < 10 ? ("0" + minutes) : minutes) + ":" + (seconds < 10 ? ("0" + seconds) : seconds)
    durationRange.value = audio.currentTime
})

durationRange.addEventListener("change" , function(){
    audio.currentTime = durationRange.value
    durationRange.max = audio.duration
})


backwardBtn.addEventListener('click' , function(){
     index--;
    if (index < 0) {
        index = audios.length - 1;
    }
    loadAudios(index);
})

forwardBtn.addEventListener('click' , function(){
    index++;
    if (index >= audios.length) {
        index = 0;
    }
    loadAudios(index);
})

playBtn.addEventListener('click' , function(){
    audio.play()
})

pauseBtn.addEventListener('click' , function(){
    audio.pause()
})

stopBtn.addEventListener('click' , function(){
    audio.currentTime = 0;
    audio.pause()
})

var lastVolume = 0.5

muteBtn.addEventListener("click", function () {
 if(!audio.muted){
    lastVolume = audio.volume;
    audio.muted = true;
    volumeRange.value = 0;
 }else{
    audio.muted =false;
    audio.volume = lastVolume;
    volumeRange.value = lastVolume
 }
});

volumeRange.addEventListener('input' , function(){
    audio.volume = volumeRange.value
})

rate.addEventListener("click" , function () {
    if (audio.playbackRate === 1) {
        audio.playbackRate = 2;

    } else {
        audio.playbackRate = 1;
        
  }
})

