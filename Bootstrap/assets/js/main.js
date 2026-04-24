document.addEventListener("DOMContentLoaded", function() {
    const textElement = document.querySelector(".typewriter-text");
    if (!textElement) return;

    const words = ["English Unite, Friendship Ignite"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            textElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40; // Tốc độ xóa nhanh hơn
        } else {
            textElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 80; // Tốc độ gõ chữ mượt mà
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 3000; // Dừng lại 3 giây để người xem đọc được trọn vẹn câu
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length; 
            typingSpeed = 500; // Dừng nửa giây trước khi gõ lại
        }

        setTimeout(type, typingSpeed);
    }

    // Bắt đầu hiệu ứng sau 1 giây
    setTimeout(type, 1000);
});
