import profiles from "./data.js";

const container = document.getElementById("profile_container");


profiles.forEach((profile) => {
let card = document.createElement("div");
    card.innerHTML = `
  <div class="card_container">
  <div class="card">
    <div class="section_one">
      <img class="card_img" src="${profile.img}" alt="${profile.name}">
    </div>

    <div class="section_two">
      <div>
        <h3 class="name">${profile.name}</h3>
        <p class="role">${profile.role}</p>
      </div>

      <div class="stats">
        <div class="stat_item">
          <span class="follower">${profile.followers}</span>
          <p>Followers</p>
        </div>
        <div class="stat_item">
          <span class="following">${profile.following}</span>
          <p>Following</p>
        </div>
      </div>

      <div class="buttons">
        <button class="followBtn">Follow</button>
        <button class="messageBtn">Message</button>
      </div>
    </div>
    </div>
  </div>
`;
container.appendChild(card);


const followBtn = card.querySelector(".followBtn");
followBtn.addEventListener("click", () => {
  if (followBtn.textContent === "Follow") {
    followBtn.textContent = "Following";
    followBtn.style.backgroundColor = "#2eac23ff"; 
    followBtn.style.color = "#fff";
    followBtn.style.border = "none";
  } else {
    followBtn.textContent = "Follow";
    followBtn.style.backgroundColor = ""; // reset style
    followBtn.style.color = "";
  }
});
})


/* 
 main div container 
   div for img
      ->img
    
    div for content 
       div for name and role
       div for followers and following 
       div for button 

*/


