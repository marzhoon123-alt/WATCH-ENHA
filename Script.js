const videos = [
  {
    title: "ENHYPEN Drunk-Dazed Performance",
    youtubeId: "VIDEO_ID_1"
  },
  {
    title: "ENHYPEN Variety Episode 1",
    youtubeId: "VIDEO_ID_2"
  }
];

const container = document.getElementById("videos");

function displayVideos(videoList) {
  container.innerHTML = "";

  videoList.forEach(video => {
    container.innerHTML += `
      <div class="video-card">
        <h3>${video.title}</h3>
        <img 
          src="https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg" 
          class="thumbnail"
          onclick="playVideo(this, '${video.youtubeId}')">
      </div>
    `;
  });
}

function playVideo(element, id) {
  element.outerHTML = `
    <div class="video-wrapper">
      <iframe 
        src="https://www.youtube.com/embed/${id}?autoplay=1" 
        allowfullscreen>
      </iframe>
    </div>
  `;
}

document.getElementById("search").addEventListener("input", function(e) {
  const query = e.target.value.toLowerCase();
  const filtered = videos.filter(video =>
    video.title.toLowerCase().includes(query)
  );
  displayVideos(filtered);
});

displayVideos(videos);
