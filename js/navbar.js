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