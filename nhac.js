document.addEventListener("DOMContentLoaded", function() {
    startMusic();
});

function startMusic() {
    var audio = new Audio('music/nhac.mp3'); // Đường dẫn tới file nhạc
    audio.loop = true; // Thiết lập để lặp lại nhạc khi nó kết thúc
    audio.play(); // Bắt đầu phát nhạc

    // Lắng nghe sự kiện 'ended' để phát lại nhạc khi kết thúc
    audio.addEventListener('ended', function() {
        this.currentTime = 0; // Đặt thời gian hiện tại của audio về 0
        this.play(); // Phát nhạc lại
    }, false);
}