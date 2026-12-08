console.log("JavaScript is linked and ready to go!");

// =====================================
// LUCY: SOUND AND BUTTON
// =====================================

// Finds Lucy's button and audio file in the HTML
let lucyButton = document.getElementById("lucyButton");
let selecturheroes = document.getElementById("selecturheroes");

// Finds the audio player used for album previews
let albumPreview = document.getElementById("albumPreview");

// Sets Lucy's button sound volume
selecturheroes.volume = 0.2;

// Plays Lucy's sound when the L button is clicked
lucyButton.addEventListener("click", function () {
  selecturheroes.currentTime = 0;

  selecturheroes.play().catch(function (error) {
    // Logs an error message if Lucy's sound does not play
    console.log("Lucy sound error:", error);
  });
});

// Finds the left section that holds the artist buttons
let buttonRow = document.getElementById("buttonRow");

// =====================================
// L BUTTON: LUCY CONTENT
// =====================================

function lucyClicked() {
  // Replaces the L and B buttons with Lucy's artist sidebar
  buttonRow.innerHTML = `
    <div class="artist-sidebar red lucy-font">
      <h1>Lucy Bedroque</h1>

      <!-- Clicking the image takes the user back home -->
      <img src="images/Lucy.png" onclick="goHome()">

      <!-- Tells the user that the image is clickable -->
      <p>Click image to go home</p>
    </div>
  `;

  // Changes the four album covers to Lucy's albums
  document.getElementById("album1").src = "images/Sisterhood.png";
  document.getElementById("album2").src = "images/Fete De La Vanille.png";
  document.getElementById("album3").src = "images/Unmusique.png";
  document.getElementById("album4").src = "images/c.png";

  // Sisterhood album preview
  document.getElementById("album1").onclick = function () {
    albumPreview.src = "sounds/INFINITUDE  UROBOROS.mp3";
    albumPreview.currentTime = 0;
    albumPreview.play();
    albumPreview.volume = 0.2;
  };

  // Fete De La Vanille album preview
  document.getElementById("album2").onclick = function () {
    albumPreview.src = "sounds/Knot Me.mp3";
    albumPreview.currentTime = 0;
    albumPreview.play();
    albumPreview.volume = 0.2;
  };

  // Unmusique album preview
  document.getElementById("album3").onclick = function () {
    albumPreview.src = "sounds/2010 justin beiber.mp3";
    albumPreview.currentTime = 0;
    albumPreview.play();
    albumPreview.volume = 0.2;
  };

  // c album preview
  document.getElementById("album4").onclick = function () {
    albumPreview.src = "sounds/IK My Influence.mp3";
    albumPreview.currentTime = 0;
    albumPreview.play();
    albumPreview.volume = 0.2;
  };

  // Changes the music video and its volume
  document.getElementById("musicVideo").src = "music videos/SPEED DEMON.mp4";
  document.getElementById("musicVideo").volume = 0.3;

  // Changes Lucy's name and biography
  document.getElementById("name").innerHTML = "Lucy Bedroque";

  document.getElementById("Information and Bio").innerHTML =
    "Jeremiah Mark, known as Lucy Bedroque, is a rapper, producer, and songwriter from the Bronx, New York, now based in California. He began making lo-fi beats before becoming involved in the online digicore scene. His music combines influences from rock, metal, shoegaze, and electronic sounds, often focusing on storytelling and personal emotions. In 2024, he changed his name from lostrushi to Lucy Bedroque.";

  // Changes Lucy's discography information
  document.getElementById("works").innerHTML = "Lucy Discography Info";

  document.getElementById("album information").innerHTML =
    "Lucy Bedroque started way back in 2020 and made music on digicore beats and made maplekore with another artist named Kaystrueno, in June of 2023 he made his first album called Sisterhood. A year later, 2024 Lucy changed his name from Lostrushi to Lucy Bedroque along with the making of three eps one with his friend EgoBreak and his most popular work Fete De La Vanille. In 2025 he debuted with his second album called Unmusique and was now part of a record label called Deadair this album also introduces Lucy's new sound with rage as he is carrying on this into his later projects. This year in 2026 Lucy made a game to promote his album c and it was called Paradise Chateau, as of right now c is Lucy's latest album out right now.";

  // Changes the colors of Lucy's page
  document.querySelector(".middle-row").style.backgroundColor = "#201719";
  document.querySelector(".middle-row").style.color = "#F5EEEE";

  document.querySelector(".orange_box").style.backgroundColor = "#C9828C";
  document.querySelector(".orange_box").style.color = "#201719";

  // Shows the music video and changes its border color
  document.querySelector(".video-box").style.display = "block";
  document.querySelector(".video-box").style.borderColor = "#C9828C";

  // Changes the video thumbnail
  document.getElementById("musicVideo").poster = "images/c.png";
}

// =====================================
// BLEOOD: SOUND AND BUTTON
// =====================================

// Finds Bleood's audio file and sets its volume
let omg = document.getElementById("omg");
omg.volume = 0.3;

// =====================================
// B BUTTON: BLEOOD CONTENT
// =====================================

function bleoodClicked() {
  // Plays Bleood's button sound
  omg.currentTime = 0;
  omg.play();

  // Changes the four album covers to Bleood's albums
  document.getElementById("album1").src = "images/Pain.png";
  document.getElementById("album2").src = "images/Rascal 51.png";
  document.getElementById("album3").src = "images/How bleood Stole Xmas.png";
  document.getElementById("album4").src = "images/KYI.png";

  // Pain album preview
  document.getElementById("album1").onclick = function () {
    albumPreview.src = "sounds/i kno u kno wat u did.mp3";
    albumPreview.currentTime = 0;
    albumPreview.play();
    albumPreview.volume = 0.2;
  };

  // Rascal 51 album preview
  document.getElementById("album2").onclick = function () {
    albumPreview.src = "sounds/munni blu like rem.mp3";
    albumPreview.currentTime = 0;
    albumPreview.play();
    albumPreview.volume = 0.2;
  };

  // How Bleood Stole Xmas album preview
  document.getElementById("album3").onclick = function () {
    albumPreview.src = "sounds/SANTA LEFT A BODY.mp3";
    albumPreview.currentTime = 0;
    albumPreview.play();
    albumPreview.volume = 0.2;
  };

  // Kill Your Idols album preview
  document.getElementById("album4").onclick = function () {
    albumPreview.src = "sounds/she loves me i hate her.mp3";
    albumPreview.currentTime = 0;
    albumPreview.play();
    albumPreview.volume = 0.2;
  };

  // Changes the music video and its volume
  document.getElementById("musicVideo").src =
    "music videos/cryn innis coupe video.mp4";
  document.getElementById("musicVideo").volume = 0.2;

  // Changes Bleood's name and biography
  document.getElementById("name").innerHTML = "Bleood";

  document.getElementById("Information and Bio").innerHTML =
    "Jamari Spencer also known as Bleood is a American rapper and producer, who used to be part of New York rapper Xaviersobased's collective 1c34. Bleood was labeled as one of the 32 coolest artists of 2026 by The Fader, his song Alucard was featured on Pitchfork's list of 10 to hear.";

  // Changes Bleood's discography information
  document.getElementById("works").innerHTML = "Bleood Discography Info";

  document.getElementById("album information").innerHTML =
    "Bleood released his early projects under different aliases before gaining attention with enamored with dread in 2022. He followed this with the EP seal of memories in 2023 and his first official mixtape, pain, in 2025. Later that year, he released rascal 51 and how bleood stole Xmas. In 2026, he released PROTAGONIST and his debut studio album, KILL YOUR IDOLS, continuing to expand his experimental sound.";

  // Changes the video thumbnail
  document.getElementById("musicVideo").poster = "images/KYI.png";

  // Replaces the L and B buttons with Bleood's artist sidebar
  buttonRow.innerHTML = `
    <div class="artist-sidebar white">
      <h1>Bleood</h1>

      <!-- Clicking the image takes the user back home -->
      <img src="images/Bleood.jpg" onclick="goHome()">

      <!-- Tells the user that the image is clickable -->
      <p>Click image to go home</p>
    </div>
  `;

  // Changes the colors of Bleood's page
  document.querySelector(".middle-row").style.backgroundColor = "#1B151D";
  document.querySelector(".middle-row").style.color = "#E8E0E8";

  document.querySelector(".orange_box").style.backgroundColor = "#64506F";
  document.querySelector(".orange_box").style.color = "#FFFFFF";

  // Shows the music video and changes its border color
  document.querySelector(".video-box").style.display = "block";
  document.querySelector(".video-box").style.borderColor = "#64506F";
}

// =====================================
// HOMEPAGE
// =====================================

// Reloads the page to return to the original homepage
function goHome() {
  location.reload();
}
