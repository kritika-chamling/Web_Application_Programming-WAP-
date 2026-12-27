// without jquery

// document.getElementById("magicBtn").addEventListener("click", function() {
//   var box = document.getElementById("box");
//   if (box.style.display === "none") {
//     box.style.display = "block";
//   } else {
//     box.style.display = "none";
//   }
// });
    
    
//with jquery

    // // 2. Wait for document to load
    $(document).ready(function(){
      
      // 3. Select button -> Add Click Event
      $("#magicBtn").click(function(){
        
        // 4. Select box -> Toggle Visibility (Hide/Show)
        $("#box").slideToggle("slow"); 
        
      })

    })