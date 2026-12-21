const btn = document.getElementById("magicBtn");

        // A list of messages to cycle through
        const messages = [
            "Too Slow! 😈", 
            "Over Here! 👋", 
            "Missed Me! 💨", 
            "Almost! 🤏", 
            "Try Again! 😂"
        ];

        btn.addEventListener("click", function() {
            

            // Math.floor rounds down (e.g., 2.9 -> 2)
            const randomIndex = Math.floor(Math.random() * messages.length);
            console.log(randomIndex)
            btn.innerText = messages[randomIndex];

            // 4. Change Color (Optional Fun)
            btn.style.backgroundColor = getRandomColor();
        });

        // Helper function for random colors
        function getRandomColor() {
            const colors = ["#ff4757", "#2ed573", "#1e90ff", "#ffa502"];
            return colors[Math.floor(Math.random() * colors.length)];
        }
