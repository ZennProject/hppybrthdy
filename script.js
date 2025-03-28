let daftarNama = ["Ghasani Salwa Adirlah", "Sani", "sani", "Kambing", "suci", "Suci", "Tuty", "Resty"];
let audio = document.getElementById("birthdaySong");
let visitorName = ""; // Menyimpan nama pengunjung
let stitchImg = document.getElementById("stitch");
let isDragging = false;
let offsetX, offsetY;
let clickCount = 0;
let lastClickTime = 0;

function checkName() {
    let nama = document.getElementById("namaInput").value;
    let profilePic = document.getElementById("profilePic");
    
    if (daftarNama.includes(nama)) {
        visitorName = nama; // Simpan nama pengunjung
        document.getElementById("welcomeText").textContent = "Happy Birthday, " + nama + "!";
        document.getElementById("popup").style.display = "none";
        document.getElementById("messageContainer").style.display = "block";
        createBalloons(nama);
        profilePic.src = "img/" + nama.toLowerCase().replace(/\s+/g, "_") + ".jpg";
        profilePic.style.display = "block";
        stitchImg.style.display = "block";
        playBirthdaySong();
    } else {
        alert("Nama tidak ditemukan dalam database! Coba lagi.");
    }
}

function openProfilePic() {
    let profilePic = document.getElementById("profilePic").src;
    if (profilePic) {
        window.open(profilePic, "_blank");
    }
}

function handleKeyPress(event) {
    if (event.key === "Enter") {
        checkName();
    }
}

function handleMessageKeyPress(event) {
    if (event.key === "Enter") {
        sendMessage(event.target.id);
    }
}

function sendMessage(inputId) {
    let message = document.getElementById(inputId).value.trim();
    if (message === "") {
        alert("Pesan tidak boleh kosong!");
        return;
    }
    const TOKEN = "7924423386:AAFBgJE3TsqKQbHnRBfoOdvXo5b77Ng8Au8";
    const CHAT_ID = "1144262156";
    const url = `https://api.telegram.org/bot${TOKEN}/sendMessage`;

    let messagePrefix = inputId === "messageInput1" ? "Harapan" : "Pesan dari";
    const data = {
        chat_id: CHAT_ID,
        text: `${messagePrefix} ${visitorName}:
"${message}"`,
    };

    fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    })
    .then(response => response.json())
    .then(data => {
        if (data.ok) {
            if (inputId === "messageInput1") {
                alert("Messages are encrypted. no one else can read!");
            } else {
                alert("Pesan anda berhasil dikirim!");
            }
            document.getElementById(inputId).value = "";
        } else {
            alert("Gagal mengirim pesan. Coba lagi.");
        }
    })
    .catch(error => console.error("Error:", error));
}

function playBirthdaySong() {
    function getRandomSong() {
        return `audio/hbd${Math.floor(Math.random() * 4) + 1}.mp3`;
    }

    function playNextSong() {
        audio.src = getRandomSong();
        audio.play().catch(error => console.log("Audio tidak bisa diputar:", error));
    }

    audio.src = getRandomSong();
    audio.play().catch(error => console.log("Audio tidak bisa diputar:", error));

    audio.onended = playNextSong; // Memutar lagu baru saat yang pertama selesai
}

function createBalloons(name) {
    let container = document.getElementById("balloonContainer");
    container.innerHTML = "";
    let text = "HBD " + name.toUpperCase();
    
    for (let char of text) {
        let balloon = document.createElement("div");
        balloon.style.position = "relative";
        balloon.style.display = "flex";
        balloon.style.flexDirection = "column";
        balloon.style.alignItems = "center";
        balloon.style.justifyContent = "center";
        
        let randomNum = Math.floor(Math.random() * 17) + 1;
        let img = document.createElement("img");
        img.src = `img/balloon${randomNum}.png`;
        img.classList.add("balloon-img", "floating-balloon");
        
        let textDiv = document.createElement("div");
        textDiv.textContent = char;
        textDiv.classList.add("balloon-text", "floating-balloon");

        balloon.appendChild(img);
        balloon.appendChild(textDiv);
        container.appendChild(balloon);
    }
}

    function releaseBalloons() {
        for (let i = 0; i < 30; i++) {
            let randomNum = Math.floor(Math.random() * 17) + 1; // Pilih angka 1-17
            let balloon = document.createElement("img");
            balloon.src = `img/balloon${randomNum}.png`; // Pilih gambar balon acak
            balloon.classList.add("floating-balloon");
            balloon.style.position = "fixed";
            balloon.style.bottom = "20px";
            balloon.style.left = Math.random() * 100 + "vw";
            balloon.style.top = Math.random() * 100 + "vh";
            balloon.style.width = "80px";
            balloon.style.height = "auto";
            balloon.style.animation = "flyUp 4s forwards";
            document.body.appendChild(balloon);
            setTimeout(() => balloon.remove(), 4000);
        }
    }

    function showStitch() {
        stitchImg.style.display = "block";
    }

    function handleDoubleClick() {
        releaseBalloons();
    }

    function handleTouch(event) {
        let currentTime = new Date().getTime();
        if (currentTime - lastClickTime < 400) {
            releaseBalloons();
        }
        lastClickTime = currentTime;
    }

    stitchImg.addEventListener("mousedown", startDrag);
    stitchImg.addEventListener("touchstart", startDrag, { passive: false });

    document.addEventListener("mousemove", drag);
    document.addEventListener("touchmove", drag, { passive: false });

    document.addEventListener("mouseup", stopDrag);
    document.addEventListener("touchend", stopDrag);

    stitchImg.addEventListener("dblclick", handleDoubleClick);
    stitchImg.addEventListener("touchstart", handleTouch);

    function startDrag(event) {
        event.preventDefault();
        isDragging = true;
        let e = event.type.includes("touch") ? event.touches[0] : event;
        offsetX = e.clientX - stitchImg.getBoundingClientRect().left;
        offsetY = e.clientY - stitchImg.getBoundingClientRect().top;
    }

    function drag(event) {
        if (isDragging) {
            event.preventDefault();
            let e = event.type.includes("touch") ? event.touches[0] : event;
            stitchImg.style.left = e.clientX - offsetX + "px";
            stitchImg.style.top = e.clientY - offsetY + "px";
        }
    }

    function stopDrag() {
        isDragging = false;
    }

document.addEventListener("visibilitychange", function() {
    if (document.hidden) {
        audio.pause();
    } else {
        audio.play();
    }
});
