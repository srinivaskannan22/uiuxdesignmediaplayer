let display_image=document.getElementById('displayimage');
let changing_color=document.querySelectorAll('.changing');
let audio = document.getElementById('audio');
let play_button = document.getElementById('playbutton');
let icon = document.getElementById('icon');
let playmusic = false;
let time=document.getElementById('time');
let progress=document.getElementById('progress');
const image_container=["https://images.unsplash.com/photo-1524678606370-a47ad25cb82a" ,"https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4","https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f"];
var image=0;
function forward(){
    console.log(image);
    console.log(image_container.length);
    if (image<(image_container.length)-1){       
        console.log(image_container[image]);
        display_image.src=image_container[image];
        changing_color[image].style.opacity=0.5
        image+=1;
        changing_color[image].style.opacity=1
    }else if (image==image_container.length-1){
        changing_color[image].style.opacity=0.5;
        display_image.src=image_container[image];
         changing_color[image+1].style.opacity=1;

    }
}
function backward(){
    console.log(image)
    
    if (image>0){
        
        changing_color[image+1].style.opacity=0.5;
        image-=1;
        
        console.log(image_container[image]);
        changing_color[image+1].style.opacity=1;
        display_image.src=image_container[image];
        
    }else if(image==0){
        console.log(image_container[image]);
        changing_color[image+1].style.opacity=0.5;
        display_image.src="https://images.unsplash.com/photo-1511379938547-c1f69419868d";
        changing_color[image].style.opacity=1;
        image=0;
    }
}

function playing() {
    if (!playmusic) {
        audio.play();
        icon.classList.remove('fa-play');
        icon.classList.add('fa-pause');
        playmusic = true;
    } else {
        audio.pause();
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');
        playmusic = false;
    }
}

const convertSeconds = (seconds) => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)

  if (hours > 0) {
    return `${hours} hour${hours > 1 ? 's' : ''} : ${minutes} minute${minutes > 1 ? 's' : ''}`
  } else {
    return `${minutes} minute${minutes > 1 ? 's' : ''}`
  }
}


progress.addEventListener('input',(e)=>{
  audio.currentTime=e.value;
})

function changing2(){
   audio.currentTime=progress.value;

}  


audio.ontimeupdate=function(){convertSecondstoTime()};
function timeupdate(given_seconds){

    hours = Math.floor(given_seconds / 3600);
    console.log(`hours ${hours}`)
    minutes = Math.floor((given_seconds - (hours * 3600)) / 60);
    seconds = given_seconds - (hours * 3600) - (minutes * 60);
    timeString = hours.toString().padStart(2, '0') + ':' +
        minutes.toString().padStart(2, '0') + ':' +
        Math.round(seconds).toString().padStart(2, '0');
    
    return timeString    
}

function convertSecondstoTime() {

            console.log(audio.currentTime)
            time.innerHTML= timeupdate(audio.currentTime)+"/"+timeupdate(audio.duration);
            progress.value=(audio.currentTime / audio.duration) * 100
            console.log(progress.value)
        }