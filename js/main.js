function openPicture(pictureName) {
  var i;
  var x = document.getElementsByClassName("picture");
  for (i = 0; i < x.length; i++) {
    x[i].style.display = "none";  
  }
  document.getElementById(pictureName).style.display = "block";  
}

function openVideo(videoName) {
  var i;
  var x = document.getElementsByClassName("video");
  for (i = 0; i < x.length; i++) {
    x[i].style.display = "none";  
  }
  document.getElementById(videoName).style.display = "block";  
}

function openSecrets(secretName) {
  var i;
  var x = document.getElementsByClassName("secret");
  for (i = 0; i < x.length; i++) {
    x[i].style.display = "none";  
  }
  document.getElementById(secretName).style.display = "block";  
}


function textSwap() {
  var x = document.getElementById("myDIV");
  if (x.innerHTML === "GaiaMod") {
    x.innerHTML = "Versolot";
  } else {
    x.innerHTML = "GaiaMod";
  }
}


////////////////////// Years
  document.getElementById("year").innerHTML = new Date().getFullYear();
  

////////////////////// Random Messages  
  	var msg = new Array();
msg[0] = "“Even the stars will fly out, should the world can be doomed?”";
msg[1] = "“Heavens are always upon us!”";
msg[3] = "“Only 60% of people are aware of the autists' habits of running around in circles.”";
msg[4] = "“This website is powered by a <a href='https://www.walmart.com/'>Walmart store</a>! Just kidding.”";
msg[5] = "“Internet is full of surprises. Sometimes it isn't.”";
msg[6] = "“One psychic power is enough to make anything happen. Plain and simple!”";
msg[7] = "“Peppers? Um, they don't do my spicy pizza, right?”";
msg[8] = "“Like my status quo?”";
msg[9] = "“<b>WHOAH! Slow down, kiddo!</b>”";
msg[10] = "“Does this remind you of some kid stuff so much?”";
msg[11] = "“Patrick, the mayonnaise here is not an instrument!”";
msg[12] = "“Scratch = TurboWarp = PenguinMod = GaiaMod. Triple the mod fun!”";
msg[13] = "“What did you mean it's not for kids?”";
msg[14] = "“Now put that thing back where it came from or so help me!”";
msg[15] = "“<a style='color: lightblue;' href='https://www.youtube.com/channel/UC2XpeSO5OwSx42LAX1tS9Eg'>Gaia Windwave was here.</a>”";
msg[16] = "“I'll eat a hot dog.<br>Actually, I put wax on your hot dog.<br>WHAT!?”";
msg[17] = "“No files were harmed in the making of this website.”";
msg[18] = "“Did you know? Gaia is used to be an older brand from the 2010's called \"Super Jump Punch\".”";
msg[19] = "“Good things always happened!”";
msg[20] = "“Humanuh humanuh humanuh humanuh...<br>Website for humanuh?”";
msg[21] = "“Did you know? Try using \"your mom\" as the PenguinMod username to see what you get!";
msg[22] = "“I've gotta act fast!”";
msg[23] = "“OOOOOOOOOOOOOOOOOH NOOOOOOOOOOOOOOOOOOOOO!!!”";
msg[24] = "“Holy shrimp, Batman! We're trapped!”";
msg[25] = "“I went to the homepage and got a popup, asking me if I like waffles or not.”";
msg[26] = "“Oren is reading this message 💀”";
msg[27] = "“Thumbs up if you see an animated logo in this page moving downwards.”";
msg[28] = "“PARMESAN CHEEEEEEEEEEEEEEEEEEEEESE!!!! With cheddar.”";
msg[29] = "“Join the Gaia revolution and have fun like never before!”";
msg[30] = "“Great Hammer Barrage, everyone! I got shocked by the one of the shock images!”";
msg[31] = "“NOTE: If you see this message, please copy it into your signature in any Weasyl journal pages. Thank you!”";
msg[32] = "“Some say mushrooms don't grow on trees.”";
msg[33] = "“This site is built by a 36-year old who is always immature and innocent. Please avoid this.”";
msg[34] = "“Oh yeah? Try and figure your way out of this!”";
msg[35] = "“Don't ask me where I got this message from!”";
msg[36] = "“Evil scissors scare people away.”";
msg[37] = "“Who lives in a chocolate pudding at 4:00 AM?<br>Stuart Pickles!”";
msg[38] = "“PASTAAAAAAAAAAAAAAA!!!!! Just kidding!”";
msg[39] = "“I'm going to send a thank-you gift to Squidward... TORTELLINI!?”";
msg[40] = "“This website is garbage.<br>No it doesn't!”";
msg[41] = "“Why on Earth are you making an orange Jell-O at 3 in the morning!?<br>Because I cannot control of my life!”";
msg[42] = "“Who says I'm starting this meme!?”";
msg[43] = "“Down the hatch, sir!”";
msg[44] = "“It's Waka-Laka time!”";
msg[45] = "“SEGA is what Nintendon't!”";
msg[46] = "“Don't ever stop to play Friday Night Funkin' for nothing!”";
msg[47] = "“I am a strong girl, I have taken my vitamins, I have eaten all the spinach!”";
msg[48] = "“The dragon is off, but he's STILL singing!”";
msg[49] = "“Anything related to furries will be EVERYWHERE in this world!”";
msg[50] = "“Remember, folks! It's a surpreme law of physics written by a furry member. I prefer not to give a shout-out.<br>FINISH THEM!”";
msg[51] = "“To explain why the adblock won't work in Geocities.”";
msg[52] = "“I'd rather watch Wenda dance underwater...”";
msg[53] = "“🎵Boom boom boom boom<br>He's driving in my room<br>Driving cars forever and running now and ever<br>Boom boom boom boom<br>He wants to double boom<br>Bumping cars forever, and he's driving in my room🎵”";

	window.onload = function () {
		document.getElementById("random").innerHTML = msg[Math.floor(Math.random()*msg.length)];
	}
	
////////////////////// Themes
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Load stored theme
const storedTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('gui-theme', storedTheme);

// Toggle on button click
themeToggle.addEventListener('click', () => {
  const currentTheme = htmlElement.getAttribute('gui-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  htmlElement.setAttribute('gui-theme', newTheme);
  localStorage.setItem('theme', newTheme);
});

////////////////////// Penguinmod Search
function redirect() {
  var searchitem = document.getElementById("search");
  var url = "https://penguinmod.com/search?q=" + searchitem.value;
  window.open(url,"");
}

////////////////////// Current Date
        // Get the current date
        const today = new Date();

        // Define an array of month names
        const monthNames = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];
        
        // Get the month name (using getMonth() which returns 0-11)
        const month = monthNames[today.getMonth()];

        // Get the day of the month
        const day = today.getDate();
        
      const year = today.getFullYear();

        // Format the date string
        const formattedDate = `${month} ${day}, ${year}`;

        // Get the HTML element where the date will be displayed
        const dateElement = document.getElementById('currentDate');

        // Update the content of the HTML element
        dateElement.textContent = formattedDate;

setInterval(myTimer);

function myTimer() {
  const d = new Date();
  document.getElementById("time").innerHTML = d.toLocaleTimeString();
}


const navHTML = `
         <nav class="navbar navbar-expand-sm bg-menu">
  <div class="container-fluid justify-content-center text-white">
    <ul class="navbar-nav">
      <li class="nav-item">
        <a class="nav-link imageIcon" href="https://gaiawindwave90.github.io/"><img src="https://gaiawindwave90.github.io/img/logos/logo.png" alt="logo" width="70"/></a>
      </li>
      <li class="nav-item">
        <a class="nav-link disabled" href="#"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-image preview-icon"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>Pictures</a>
      </li>
      <li class="nav-item">
        <a class="nav-link disabled" href="#"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-book-open-text preview-icon"><path d="M12 5v16"/><path d="M16 13h2"/><path d="M16 9h2"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/><path d="M6 13h2"/><path d="M6 9h2"/></svg></i>Writings</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="/memes.html"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-face-slightly-smiling preview-icon"><path d="M15 10V9"/><path d="M16.472 15a6 6 0 0 1-8.943 0"/><path d="M9 10V9"/><circle cx="12" cy="12" r="10"/></svg>Memes</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="/scratch.html"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-scratch-blocks preview-icon"><path d="M19 5a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-5.586a1 1 0 0 0-.707.293l-1.414 1.414a1 1 0 0 1-.707.293H8.414a1 1 0 0 1-.707-.293l-1.414-1.414A1 1 0 0 0 5.586 20H5a2 2 0 0 1-2-2V5.286c0-.394.11-.785.36-1.09a6 6 0 0 1 9.168-.133C12.996 4.6 13.637 5 14.35 5z"/><path d="M21 12h-7.586a1 1 0 0 0-.707.293l-1.414 1.414a1 1 0 0 1-.707.293H8.414a1 1 0 0 1-.707-.293l-1.414-1.414A1 1 0 0 0 5.586 12H3"/></svg>Scratch Projects</a>
      </li>
      <li class="nav-item">
        <a class="nav-link disabled" href="#"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sparkles preview-icon"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></svg>Others</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="/GaiaMod/"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-rocket preview-icon"><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"/><path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"/></svg>GaiaMod</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="https://github.com/gaiawindwave90/gaiawindwave90.github.io"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" /></svg>GitHub</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="https://discord.gg/fFnNT8RGav"><svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><g transform="translate(-308.17268,-170.43794)"><g fill="none" stroke="#ffffff" stroke-width="2" stroke-miterlimit="10"><path d="M330.57724,185.43839c-1.84763,1.36852 -3.63986,2.19879 -5.40191,2.74211c-0.43631,-0.59255 -0.82228,-1.22418 -1.15623,-1.88635c0.63601,-0.23943 1.24683,-0.53486 1.82411,-0.87952c-0.15103,-0.11207 -0.30037,-0.22923 -0.44637,-0.34979c-3.46871,1.62661 -7.28312,1.62661 -10.79376,0c-0.14431,0.12056 -0.29367,0.23772 -0.44637,0.34979c0.57558,0.34298 1.18474,0.63841 1.82075,0.87781c-0.33394,0.66388 -0.72158,1.2938 -1.15623,1.88638c-1.76035,-0.54332 -3.55093,-1.37362 -5.39855,-2.74043c-0.37758,-4.00874 0.37758,-8.07522 3.16328,-12.24528c1.38111,-0.6418 2.85955,-1.10872 4.40511,-1.37362c0.19131,0.33959 0.41785,0.79634 0.57055,1.15969c1.61102,-0.2445 3.23713,-0.2445 4.87833,0c0.15273,-0.36335 0.37425,-0.8201 0.56386,-1.15969c1.5439,0.2649 3.02064,0.73011 4.40175,1.37023c2.41485,3.57238 3.61471,7.60152 3.17167,12.24867zM318.37385,180.81161c0.01845,-1.18854 -0.84577,-2.16312 -1.91811,-2.16312c-1.07232,0 -1.91811,0.97629 -1.91811,2.16312c0,1.18683 0.86425,2.16144 1.91811,2.16144c1.07235,0 1.91978,-0.97461 1.91811,-2.16144zM325.4623,180.81161c0.01845,-1.18854 -0.8458,-2.16312 -1.91811,-2.16312c-1.07235,0 -1.91811,0.97629 -1.91811,2.16312c0,1.18683 0.86425,2.16144 1.91811,2.16144c1.07232,0 1.91811,-0.97461 1.91811,-2.16144z"/></g></g></svg><!--rotationCenter:11.827318416521507:9.562056126123991-->Discord Server</a>
      </li>
       <li class="nav-item">
        <a class="nav-link" href="#"><i id="theme-toggle"></i></a>
      </li>

   <!-- Search Form -->
    <form class="d-flex justify-content-end" action="javascript:redirect()" method="get">
      <input id="search" class="ms-auto form-control me-2 searchinput" type="search" name="q" placeholder="Search Projects on PM..." aria-label="Search">
      <button class="btn btn-primary" type="submit">Search</button>
    </form>      
    </ul>
  </div>
</nav>
    `;

document.getElementById("GaiaNav").innerHTML = navHTML;