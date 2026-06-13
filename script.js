const card=document.querySelector(".card");

var isOpen = false;

const audio = document.querySelector("#song");

card.addEventListener("click", function() {
    isOpen = !isOpen;
    card.classList.toggle("open", isOpen);

    if (isOpen) {
        audio.play().catch(() => {          
        });
    } else {
        audio.pause();
        audio.currentTime = 0;
    }
});


